import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { HealthCategory, SeverityLevel, DamageType } from "@/types";
import { getHealthCategory, getOverallSeverity } from "@/lib/healthScore";

export { getHealthCategory, getOverallSeverity };

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getHealthCategoryStyles(category: HealthCategory): {
  text: string;
  bg: string;
  border: string;
  badge: string;
  barColor: string;
} {
  switch (category) {
    case "Excellent":
      return {
        text: "text-emerald-700",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        badge: "bg-emerald-100 text-emerald-800 border-emerald-300",
        barColor: "#22C55E",
      };
    case "Good":
      return {
        text: "text-blue-700",
        bg: "bg-blue-50",
        border: "border-blue-200",
        badge: "bg-blue-100 text-blue-800 border-blue-300",
        barColor: "#3B82F6",
      };
    case "Moderate":
      return {
        text: "text-amber-700",
        bg: "bg-amber-50",
        border: "border-amber-200",
        badge: "bg-amber-100 text-amber-800 border-amber-300",
        barColor: "#F59E0B",
      };
    case "Poor":
      return {
        text: "text-orange-700",
        bg: "bg-orange-50",
        border: "border-orange-200",
        badge: "bg-orange-100 text-orange-800 border-orange-300",
        barColor: "#F97316",
      };
    case "Critical":
      return {
        text: "text-red-700",
        bg: "bg-red-50",
        border: "border-red-200",
        badge: "bg-red-100 text-red-800 border-red-300",
        barColor: "#EF4444",
      };
  }
}

export function getSeverityStyles(severity: SeverityLevel): {
  text: string;
  bg: string;
  border: string;
  badge: string;
} {
  switch (severity) {
    case "Low":
      return {
        text: "text-emerald-700",
        bg: "bg-emerald-50",
        border: "border-emerald-200",
        badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      };
    case "Medium":
    case "Moderate":
      return {
        text: "text-amber-700",
        bg: "bg-amber-50",
        border: "border-amber-200",
        badge: "bg-amber-50 text-amber-700 border-amber-200",
      };
    case "High":
      return {
        text: "text-orange-700",
        bg: "bg-orange-50",
        border: "border-orange-200",
        badge: "bg-orange-50 text-orange-700 border-orange-200",
      };
    case "Critical":
      return {
        text: "text-red-700",
        bg: "bg-red-50",
        border: "border-red-200",
        badge: "bg-red-50 text-red-700 border-red-200",
      };
  }
}

export function getDamageTypeConfig(type: DamageType): {
  label: string;
  color: string;
  bgHex: string;
  borderHex: string;
  badgeClass: string;
} {
  switch (type) {
    case "Pothole":
      return {
        label: "Pothole",
        color: "text-red-600",
        bgHex: "rgba(239, 68, 68, 0.18)",
        borderHex: "#EF4444",
        badgeClass: "bg-red-100 text-red-700 border-red-300",
      };
    case "Crack":
      return {
        label: "Crack",
        color: "text-amber-600",
        bgHex: "rgba(245, 158, 11, 0.18)",
        borderHex: "#F59E0B",
        badgeClass: "bg-amber-100 text-amber-800 border-amber-300",
      };
    case "Surface Wear":
      return {
        label: "Surface Wear",
        color: "text-blue-600",
        bgHex: "rgba(37, 99, 235, 0.18)",
        borderHex: "#2563EB",
        badgeClass: "bg-blue-100 text-blue-800 border-blue-300",
      };
    case "Edge Damage":
      return {
        label: "Edge Damage",
        color: "text-purple-600",
        bgHex: "rgba(147, 51, 234, 0.18)",
        borderHex: "#9333EA",
        badgeClass: "bg-purple-100 text-purple-800 border-purple-300",
      };
    case "Patch Repair":
      return {
        label: "Patch Repair",
        color: "text-emerald-600",
        bgHex: "rgba(16, 185, 129, 0.18)",
        borderHex: "#10B981",
        badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-300",
      };
  }
}

export function formatDate(dateString: string): string {
  try {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}
