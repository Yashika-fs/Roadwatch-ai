import { DamageType, HealthCategory, SeverityLevel, BoundingBox, DamageSummary } from "@/types";

/**
 * Standard damage penalty configuration.
 * Strongly typed against DamageType.
 */
export const DAMAGE_PENALTIES: Record<DamageType, number> = {
  Pothole: 10,
  Crack: 5,
  "Surface Wear": 4,
  "Edge Damage": 8,
  "Patch Repair": 3,
};

/**
 * Interface returned by composite assessment metrics calculator.
 */
export interface AssessmentHealthMetrics {
  healthScore: number;
  healthCategory: HealthCategory;
  severity: SeverityLevel;
  damageCount: number;
  damageSummary: DamageSummary;
}

/**
 * Calculates the overall road health score based on detected damage items.
 *
 * Scoring logic:
 * 1. Starts at base 100.
 * 2. Deducts configured penalty for every detected damage item.
 * 3. Safely skips unknown damage types without throwing.
 * 4. Clamps the final score strictly between 0 and 100.
 *
 * @param damages Array of detected BoundingBox damage items
 * @returns Clamped health score (0-100)
 */
export function calculateHealthScore(damages: BoundingBox[] = []): number {
  if (!Array.isArray(damages) || damages.length === 0) {
    return 100;
  }

  let totalPenalty = 0;
  for (const damage of damages) {
    if (damage && typeof damage.type === "string" && damage.type in DAMAGE_PENALTIES) {
      totalPenalty += DAMAGE_PENALTIES[damage.type as DamageType];
    }
  }

  return Math.max(0, Math.min(100, 100 - totalPenalty));
}

/**
 * Maps a numerical health score (0-100) to its descriptive health category.
 *
 * Ranges:
 * - 81 to 100: "Excellent"
 * - 61 to 80:  "Good"
 * - 41 to 60:  "Moderate"
 * - 21 to 40:  "Poor"
 * - 0 to 20:   "Critical"
 *
 * @param score Road health score (0-100)
 * @returns HealthCategory
 */
export function getHealthCategory(score: number): HealthCategory {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score)));

  if (clampedScore >= 81) return "Excellent";
  if (clampedScore >= 61) return "Good";
  if (clampedScore >= 41) return "Moderate";
  if (clampedScore >= 21) return "Poor";
  return "Critical";
}

/**
 * Maps a numerical health score (0-100) to the overall road severity level.
 * Uses canonical "Medium" severity (instead of "Moderate").
 *
 * Ranges:
 * - 66 to 100: "Low"
 * - 41 to 65:  "Medium"
 * - 21 to 40:  "High"
 * - 0 to 20:   "Critical"
 *
 * @param score Road health score (0-100)
 * @returns SeverityLevel ("Low" | "Medium" | "High" | "Critical")
 */
export function getOverallSeverity(score: number): SeverityLevel {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score)));

  if (clampedScore >= 66) return "Low";
  if (clampedScore >= 41) return "Medium";
  if (clampedScore >= 21) return "High";
  return "Critical";
}

/**
 * Generates an aggregated count breakdown of each supported damage type.
 * Always initializes all 5 damage types to 0.
 * Safely skips unknown types without crashing.
 *
 * @param damages Array of detected BoundingBox damage items
 * @returns DamageSummary object
 */
export function generateDamageSummary(damages: BoundingBox[] = []): DamageSummary {
  const summary: DamageSummary = {
    Pothole: 0,
    Crack: 0,
    "Surface Wear": 0,
    "Edge Damage": 0,
    "Patch Repair": 0,
  };

  if (!Array.isArray(damages)) {
    return summary;
  }

  for (const damage of damages) {
    if (damage && typeof damage.type === "string" && damage.type in summary) {
      summary[damage.type as DamageType] += 1;
    }
  }

  return summary;
}

/**
 * Calculates all primary road assessment health metrics in a single side-effect-free call.
 * Suitable for both simulated detection and real YOLO / FastAPI integration.
 *
 * @param damages Array of detected BoundingBox damage items
 * @returns AssessmentHealthMetrics
 */
export function calculateAssessmentMetrics(damages: BoundingBox[] = []): AssessmentHealthMetrics {
  const safeDamages = Array.isArray(damages) ? damages : [];
  const healthScore = calculateHealthScore(safeDamages);
  const healthCategory = getHealthCategory(healthScore);
  const severity = getOverallSeverity(healthScore);
  const damageSummary = generateDamageSummary(safeDamages);

  return {
    healthScore,
    healthCategory,
    severity,
    damageCount: safeDamages.length,
    damageSummary,
  };
}
