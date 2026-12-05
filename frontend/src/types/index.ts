export type DamageType =
  | "Pothole"
  | "Crack"
  | "Surface Wear"
  | "Edge Damage"
  | "Patch Repair";

export type SeverityLevel = "Low" | "Medium" | "Moderate" | "High" | "Critical";

export type HealthCategory =
  | "Excellent" // 81-100
  | "Good"      // 61-80
  | "Moderate"  // 41-60
  | "Poor"      // 21-40
  | "Critical"; // 0-20

export type DamageSummary = Record<DamageType, number>;

export interface BoundingBox {
  id: string;
  type: DamageType;
  x: number; // percentage (0-100)
  y: number; // percentage (0-100)
  width: number; // percentage (0-100)
  height: number; // percentage (0-100)
  confidence: number; // percentage (0-100)
  severity: SeverityLevel;
  notes?: string;
}

export interface Assessment {
  id: string;
  image: string;
  createdAt: string;
  healthScore: number;
  healthCategory: HealthCategory;
  severity: SeverityLevel;
  confidence: number;
  damageCount: number;
  damages: BoundingBox[];
  damageSummary?: DamageSummary;
  roadName?: string;
  location?: string;
  description?: string;
  isSaved?: boolean;
}

export interface Report {
  id: string;
  assessmentId: string;
  roadName: string;
  location: string;
  description: string;
  healthScore: number;
  healthCategory: HealthCategory;
  severity: SeverityLevel;
  damageCount: number;
  confidence: number;
  createdAt: string;
  image: string;
  damages: BoundingBox[];
  status:
    | "Pending Review"
    | "Scheduled"
    | "Repaired"
    | "Archived"
    | "Approved"
    | "Under Review"
    | "Need Inspection"
    | "Rejected";
}

export interface FilterOptions {
  search: string;
  healthCategory: string;
  severity: string;
  status: string;
  sortBy: "date-desc" | "date-asc" | "health-asc" | "health-desc" | "damage-desc";
}

export interface SampleImagePreset {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  suggestedRoadName: string;
  suggestedLocation: string;
  simulatedDamages: BoundingBox[];
  simulatedHealthScore: number;
  simulatedSeverity: SeverityLevel;
}
