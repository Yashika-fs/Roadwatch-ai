import React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium rounded-btn transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-brand-primary text-white hover:bg-brand-secondary focus:ring-brand-primary active:scale-[0.98] shadow-sm",
    secondary:
      "bg-brand-accent text-white hover:bg-blue-700 focus:ring-brand-accent active:scale-[0.98] shadow-sm",
    outline:
      "border border-infra-border bg-white text-infra-slate hover:bg-slate-50 hover:border-slate-300 focus:ring-brand-primary",
    danger:
      "bg-infra-error text-white hover:bg-red-600 focus:ring-red-500 shadow-sm",
    ghost:
      "bg-transparent text-infra-slate hover:bg-slate-100 focus:ring-slate-300",
  };

  const sizes = {
    sm: "text-xs px-3 py-1.5 gap-1.5",
    md: "text-sm px-4 py-2.5 gap-2",
    lg: "text-base px-6 py-3 gap-2.5 font-semibold",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
