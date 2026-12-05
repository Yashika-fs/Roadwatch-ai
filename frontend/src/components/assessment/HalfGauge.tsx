"use client";

import React from "react";

interface HalfGaugeProps {
  score: number; // 0 - 100
  tier?: string;
  subtext?: string;
}

export function HalfGauge({ score, tier = "Poor", subtext }: HalfGaugeProps) {
  // SVG Half Arc calculations
  // Angle: 0 to 180 degrees (left to right)
  const clampedScore = Math.max(0, Math.min(100, score));
  const angle = (clampedScore / 100) * 180; // 0deg (left) to 180deg (right)

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="relative w-48 h-28 overflow-hidden flex items-end justify-center">
        <svg viewBox="0 0 200 110" className="w-full h-full overflow-visible">
          {/* Defs for gradient arc */}
          <defs>
            <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="25%" stopColor="#F97316" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="75%" stopColor="#84CC16" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
          </defs>

          {/* Background Track Arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#E2E8F0"
            strokeWidth="14"
            strokeLinecap="round"
          />

          {/* Value Progress Arc */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="url(#gaugeGradient)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray="251.3"
            strokeDashoffset={251.3 - (clampedScore / 100) * 251.3}
            className="transition-all duration-1000 ease-out"
          />

          {/* Scale labels */}
          <text x="20" y="112" fontSize="10" fill="#94A3B8" fontWeight="bold" textAnchor="middle">
            0
          </text>
          <text x="180" y="112" fontSize="10" fill="#94A3B8" fontWeight="bold" textAnchor="middle">
            100
          </text>
        </svg>

        {/* Center Score */}
        <div className="absolute bottom-1 flex flex-col items-center justify-center text-center">
          <div className="flex items-baseline gap-0.5">
            <span className="text-3xl font-black text-[#0F172A] leading-none">
              {score}
            </span>
            <span className="text-xs font-semibold text-slate-400 leading-none">
              / 100
            </span>
          </div>
          <span
            className={`text-xs font-bold mt-1 ${
              score <= 20
                ? "text-red-600"
                : score <= 40
                ? "text-red-500"
                : score <= 60
                ? "text-amber-500"
                : score <= 80
                ? "text-blue-600"
                : "text-emerald-600"
            }`}
          >
            {tier}
          </span>
        </div>
      </div>

      {subtext && (
        <p className="text-[11px] text-infra-muted text-center max-w-[240px] mt-2 leading-relaxed">
          {subtext}
        </p>
      )}
    </div>
  );
}
