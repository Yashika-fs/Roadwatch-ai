import React from "react";
import { HealthCategory } from "@/types";
import { getHealthCategoryStyles } from "@/lib/utils";

interface HealthGaugeProps {
  score: number;
  category: HealthCategory;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function HealthGauge({
  score,
  category,
  size = "md",
  showLabel = true,
}: HealthGaugeProps) {
  const styles = getHealthCategoryStyles(category);

  // SVG Circular progress math
  const dimensions = {
    sm: { size: 64, stroke: 6, text: "text-base font-bold", subtext: "text-[10px]" },
    md: { size: 100, stroke: 9, text: "text-2xl font-bold", subtext: "text-xs" },
    lg: { size: 140, stroke: 12, text: "text-4xl font-bold", subtext: "text-sm" },
  }[size];

  const radius = (dimensions.size - dimensions.stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(100, score));
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative inline-flex items-center justify-center">
        <svg
          width={dimensions.size}
          height={dimensions.size}
          className="transform -rotate-90"
        >
          {/* Background circle */}
          <circle
            cx={dimensions.size / 2}
            cy={dimensions.size / 2}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={dimensions.stroke}
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={dimensions.size / 2}
            cy={dimensions.size / 2}
            r={radius}
            stroke={styles.barColor}
            strokeWidth={dimensions.stroke}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`leading-none ${dimensions.text} text-infra-slate`}>
            {score}
          </span>
          <span className={`text-infra-muted font-medium ${dimensions.subtext}`}>
            / 100
          </span>
        </div>
      </div>

      {showLabel && (
        <div className="mt-2 text-center">
          <span
            className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles.badge}`}
          >
            {category}
          </span>
        </div>
      )}
    </div>
  );
}
