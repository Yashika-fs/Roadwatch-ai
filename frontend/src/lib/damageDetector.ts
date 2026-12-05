import { Assessment, BoundingBox, DamageType, SeverityLevel } from "@/types";
import { calculateAssessmentMetrics } from "@/lib/healthScore";

// Simulated AI Damage Detection Engine
export function simulateRoadAssessment(
  imageDataUrl: string,
  roadName?: string,
  location?: string
): Promise<Assessment> {
  return new Promise((resolve) => {
    // Generate realistic bounding boxes
    const damageTypesPool: DamageType[] = [
      "Pothole",
      "Crack",
      "Surface Wear",
      "Edge Damage",
      "Patch Repair",
    ];
    const count = Math.floor(Math.random() * 4) + 2; // 2 to 5 damages

    const damages: BoundingBox[] = [];

    for (let i = 0; i < count; i++) {
      const type = damageTypesPool[Math.floor(Math.random() * damageTypesPool.length)];
      const x = Math.floor(Math.random() * 55) + 15;
      const y = Math.floor(Math.random() * 50) + 20;
      const width = Math.floor(Math.random() * 25) + 15;
      const height = Math.floor(Math.random() * 20) + 12;
      const confidence = Math.floor(Math.random() * 15) + 84; // 84-98%

      let severity: SeverityLevel = "Medium";
      if (type === "Pothole") {
        severity = Math.random() > 0.4 ? "Critical" : "High";
      } else if (type === "Crack") {
        severity = Math.random() > 0.5 ? "High" : "Medium";
      } else if (type === "Edge Damage") {
        severity = Math.random() > 0.5 ? "High" : "Medium";
      } else if (type === "Patch Repair") {
        severity = "Medium";
      } else {
        severity = "Low";
      }

      damages.push({
        id: `gen-box-${i + 1}-${Date.now()}`,
        type,
        x,
        y,
        width,
        height,
        confidence,
        severity,
        notes: `AI detected ${type.toLowerCase()} with ${confidence}% confidence.`,
      });
    }

    // Centralized Health Score calculation
    const metrics = calculateAssessmentMetrics(damages);

    const avgConfidence = Math.round(
      damages.reduce((acc, d) => acc + d.confidence, 0) / (damages.length || 1)
    );

    const assessment: Assessment = {
      id: `asm-${Date.now().toString(36)}`,
      image: imageDataUrl,
      createdAt: new Date().toISOString(),
      healthScore: metrics.healthScore,
      healthCategory: metrics.healthCategory,
      severity: metrics.severity,
      confidence: avgConfidence || 92,
      damageCount: metrics.damageCount,
      damages,
      damageSummary: metrics.damageSummary,
      roadName: roadName || "Road Assessment Sample",
      location: location || "Assessment Zone",
      isSaved: false,
    };

    // Small simulated delay for realism
    setTimeout(() => {
      resolve(assessment);
    }, 1800);
  });
}
