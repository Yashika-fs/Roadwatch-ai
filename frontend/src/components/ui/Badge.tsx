import React from "react";
import { cn } from "@/lib/utils";
import { HealthCategory, SeverityLevel, DamageType } from "@/types";
import { getHealthCategoryStyles, getSeverityStyles, getDamageTypeConfig } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
  variant?: "default" | "outline" | "success" | "warning" | "error" | "info";
  size?: "sm" | "md";
}

export function Badge({
  children,
  className,
  variant = "default",
  size = "md",
  ...props
}: BadgeProps) {
  const base = "inline-flex items-center font-medium rounded-full border transition-colors";
  const sizes = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-xs font-semibold",
  };
  const variants = {
    default: "bg-slate-100 text-slate-800 border-slate-200",
    outline: "bg-transparent text-slate-700 border-slate-300",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
    error: "bg-red-50 text-red-700 border-red-200",
    info: "bg-blue-50 text-blue-700 border-blue-200",
  };

  return (
    <span className={cn(base, sizes[size], variants[variant], className)} {...props}>
      {children}
    </span>
  );
}

export function HealthBadge({ category, score }: { category: HealthCategory; score?: number }) {
  const styles = getHealthCategoryStyles(category);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border",
        styles.badge
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: styles.barColor }} />
      {category} {score !== undefined && <span className="opacity-75">({score}/100)</span>}
    </span>
  );
}

export function SeverityBadge({ severity }: { severity: SeverityLevel }) {
  const styles = getSeverityStyles(severity);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border",
        styles.badge
      )}
    >
      {severity}
    </span>
  );
}

export function DamageTypeBadge({ type }: { type: DamageType }) {
  const config = getDamageTypeConfig(type);
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border",
        config.badgeClass
      )}
    >
      <span className="w-2 h-2 rounded-sm" style={{ backgroundColor: config.borderHex }} />
      {type}
    </span>
  );
}
