"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Download,
  Save,
  ArrowLeft,
  Maximize2,
  Sparkles,
  HeartPulse,
  AlertTriangle,
  Target,
  ShieldAlert,
  Wrench,
  Info,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { motion } from "framer-motion";
import { useAssessment } from "@/context/AssessmentContext";
import { AssessmentStepper } from "@/components/assessment/AssessmentStepper";
import { HalfGauge } from "@/components/assessment/HalfGauge";
import {
  VIEWPORT_60,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

const RADIAN = Math.PI / 180;

const renderConfidencePercentage = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  value,
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.52;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  if (value < 6) return null;
  return (
    <text
      x={x}
      y={y}
      fill="#FFFFFF"
      textAnchor="middle"
      dominantBaseline="central"
      className="text-[10px] font-black font-mono select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
    >
      {`${Math.round(value)}%`}
    </text>
  );
};

export default function AssessmentResultsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { getAssessmentById, isLoaded } = useAssessment();
  const [activeBox, setActiveBox] = useState<string | null>(null);

  const assessment = getAssessmentById(resolvedParams.id) || {
    id: "asm-0537",
    image: "/images/hero-road.jpg",
    healthScore: 42,
    healthCategory: "Poor" as const,
    severity: "High" as const,
    confidence: 94,
    damageCount: 6,
    damages: [],
  };

  const confidenceData = [
    { name: "High (70-100%)", value: 75, color: "#22C55E" },
    { name: "Medium (40-70%)", value: 20, color: "#EAB308" },
    { name: "Low (0-40%)", value: 5, color: "#EF4444" },
  ];

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Stepper */}
        <div className="space-y-1">
          <AssessmentStepper currentStep={3} />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Link href="/assess">
            <button className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-infra-border bg-white text-xs font-semibold text-infra-slate hover:bg-slate-50 transition shadow-2xs">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Assessment</span>
            </button>
          </Link>

          <button
            onClick={() => alert("Report downloaded successfully as CSV.")}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-infra-border bg-white text-xs font-semibold text-infra-slate hover:bg-slate-50 transition shadow-2xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Report</span>
          </button>

          <Link href={`/assessment/${resolvedParams.id}/save`}>
            <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition active:scale-[0.98]">
              <Save className="w-3.5 h-3.5" />
              <span>Save Report</span>
            </button>
          </Link>
        </div>
      </div>

      {/* Main Grid: Left Column Visuals & Damage Summary | Right Column Metrics & Interpretation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* ================= LEFT COLUMN (6 Cols) ================= */}
        <div className="lg:col-span-6 space-y-6">
          {/* Card 1: Detected Road Damage Visualizer - 60% Scroll Triggered */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_60}
            variants={fadeInUpVariants}
            className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-4 overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-infra-slate">
                Detected Road Damage
              </h3>
              <button
                onClick={() => alert("Fullscreen visualizer")}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Visual Scan Container with Bounding Boxes */}
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-infra-border select-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assessment.image || "/images/hero-road.jpg"}
                alt="Detected road defects"
                className="w-full h-full object-cover"
              />

              {/* 1. Pothole Box (Red) */}
              <div
                style={{ top: "36%", left: "22%", width: "24%", height: "24%" }}
                className="absolute border-2 border-[#EF4444] rounded-md transition-all cursor-pointer bg-red-500/10 hover:bg-red-500/20"
              >
                <div className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-bold text-white bg-[#EF4444] rounded-t-sm whitespace-nowrap">
                  Pothole 93%
                </div>
              </div>

              {/* 2. Crack Box (Orange) */}
              <div
                style={{ top: "32%", left: "54%", width: "28%", height: "24%" }}
                className="absolute border-2 border-[#F97316] rounded-md transition-all cursor-pointer bg-orange-500/10 hover:bg-orange-500/20"
              >
                <div className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-bold text-white bg-[#F97316] rounded-t-sm whitespace-nowrap">
                  Crack 88%
                </div>
              </div>

              {/* 3. Surface Wear Box (Purple) */}
              <div
                style={{ top: "58%", left: "12%", width: "22%", height: "20%" }}
                className="absolute border-2 border-[#9333EA] rounded-md transition-all cursor-pointer bg-purple-500/10 hover:bg-purple-500/20"
              >
                <div className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-bold text-white bg-[#9333EA] rounded-t-sm whitespace-nowrap">
                  Surface Wear 78%
                </div>
              </div>

              {/* 4. Edge Break Box (Blue) */}
              <div
                style={{ top: "54%", left: "44%", width: "22%", height: "20%" }}
                className="absolute border-2 border-[#2563EB] rounded-md transition-all cursor-pointer bg-blue-500/10 hover:bg-blue-500/20"
              >
                <div className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-bold text-white bg-[#2563EB] rounded-t-sm whitespace-nowrap">
                  Edge Break 85%
                </div>
              </div>

              {/* 5. Patch Repair Box (Green) */}
              <div
                style={{ top: "56%", left: "68%", width: "20%", height: "18%" }}
                className="absolute border-2 border-[#10B981] rounded-md transition-all cursor-pointer bg-emerald-500/10 hover:bg-emerald-500/20"
              >
                <div className="absolute -top-5 left-0 px-1.5 py-0.5 text-[10px] font-bold text-white bg-[#10B981] rounded-t-sm whitespace-nowrap">
                  Patch Repair 90%
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Damage Type Summary Table - 60% Scroll Triggered */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_60}
            variants={fadeInUpVariants}
            className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-4 overflow-hidden"
          >
            <h3 className="text-sm font-bold text-infra-slate">
              Damage Type Summary
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-infra-border text-[11px] font-bold text-infra-muted uppercase tracking-wider pb-2">
                    <th className="pb-2.5 font-bold">Damage Type</th>
                    <th className="pb-2.5 font-bold text-center">Count</th>
                    <th className="pb-2.5 font-bold text-center">Confidence</th>
                    <th className="pb-2.5 font-bold text-right">Distribution</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-infra-border">
                  {[
                    { type: "Pothole", count: 2, conf: "92%", pct: "33%", color: "#EF4444" },
                    { type: "Crack", count: 3, conf: "88%", pct: "50%", color: "#F97316" },
                    { type: "Surface Wear", count: 1, conf: "78%", pct: "17%", color: "#9333EA" },
                    { type: "Edge Break", count: 1, conf: "85%", pct: "17%", color: "#2563EB" },
                    { type: "Patch Repair", count: 1, conf: "90%", pct: "17%", color: "#10B981" },
                  ].map((row) => (
                    <tr key={row.type} className="hover:bg-slate-50/50">
                      <td className="py-2.5 font-medium text-infra-slate whitespace-nowrap">
                        {row.type}
                      </td>
                      <td className="py-2.5 text-center font-bold text-slate-700 font-mono whitespace-nowrap">
                        {row.count}
                      </td>
                      <td className="py-2.5 text-center font-bold text-slate-700 font-mono whitespace-nowrap">
                        {row.conf}
                      </td>
                      <td className="py-2.5 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-20 sm:w-28 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                            <div
                              style={{ width: row.pct, backgroundColor: row.color }}
                              className="h-full rounded-full"
                            />
                          </div>
                          <span className="font-mono text-slate-600 font-bold w-7 text-right text-[11px]">
                            {row.pct}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>

        {/* ================= RIGHT COLUMN (6 Cols) ================= */}
        <div className="lg:col-span-6 space-y-5">
          {/* Top 4 KPI Metrics Grid (2x2 Grid) - 60% Scroll Triggered */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_60}
            variants={staggerContainerVariants}
            className="grid grid-cols-2 gap-3.5"
          >
            {/* KPI 1: Damage Detected */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-4 sm:p-4.5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-infra-muted whitespace-nowrap">
                  Damage Detected
                </span>
              </div>
              <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center my-2 border border-sky-100 shrink-0">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-2xl sm:text-3xl font-black text-infra-slate leading-none">
                  {assessment.damageCount || 6}
                </h4>
                <p className="text-[11px] text-infra-muted mt-1 whitespace-nowrap">Issues Found</p>
              </div>
            </motion.div>

            {/* KPI 2: Road Health Score */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-4 sm:p-4.5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-infra-muted whitespace-nowrap">
                  Road Health Score
                </span>
              </div>
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center my-2 border border-emerald-100 shrink-0">
                <HeartPulse className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <div className="flex items-baseline gap-1">
                  <h4 className="text-2xl sm:text-3xl font-black text-infra-slate leading-none">
                    {assessment.healthScore}
                  </h4>
                  <span className="text-xs text-slate-400 font-medium">/ 100</span>
                </div>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-red-100 text-red-700 whitespace-nowrap">
                  {assessment.healthCategory}
                </span>
              </div>
            </motion.div>

            {/* KPI 3: Severity Level */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-4 sm:p-4.5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-infra-muted whitespace-nowrap">
                  Severity Level
                </span>
              </div>
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center my-2 border border-orange-100 shrink-0">
                <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-2xl sm:text-3xl font-black text-red-600 leading-none">
                  {assessment.severity}
                </h4>
                <p className="text-[11px] text-infra-muted mt-1 whitespace-nowrap">Severe Damage</p>
              </div>
            </motion.div>

            {/* KPI 4: Confidence Score */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-4 sm:p-4.5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-infra-muted whitespace-nowrap">
                  Confidence Score
                </span>
              </div>
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center my-2 border border-purple-100 shrink-0">
                <Target className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h4 className="text-2xl sm:text-3xl font-black text-infra-slate leading-none">
                  {assessment.confidence}%
                </h4>
                <p className="text-[11px] text-infra-muted mt-1 whitespace-nowrap">High Confidence</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Middle Row (2 side-by-side cards: Health Arc + Severity Indicator) - 60% Scroll Triggered */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_60}
            variants={staggerContainerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {/* Road Health Score Half Gauge Card */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between items-center text-center overflow-hidden"
            >
              <h4 className="text-xs font-bold text-infra-slate mb-1 w-full text-left">
                Road Health Score
              </h4>
              <div className="my-1 w-full">
                <HalfGauge
                  score={assessment.healthScore}
                  tier={assessment.healthCategory}
                  subtext="Road condition evaluated. Maintenance and repairs recommended."
                />
              </div>
            </motion.div>

            {/* Severity Indicator Card */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between items-center text-center overflow-hidden"
            >
              <h4 className="text-xs font-bold text-infra-slate mb-2 w-full text-left">
                Severity Indicator
              </h4>
              <div className="my-auto flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mb-2 border border-red-100">
                  <ShieldAlert className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-red-600">{assessment.severity}</h3>
                <p className="text-[11px] text-infra-muted max-w-[180px] mt-1 leading-tight">
                  Severe damage detected. Immediate attention required.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Lower Row (2 side-by-side cards: Confidence Breakdown + Interpretation Scale) - 60% Scroll Triggered */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_60}
            variants={staggerContainerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {/* Confidence Breakdown Donut Card */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
            >
              <h4 className="text-xs font-bold text-infra-slate mb-2">
                Confidence Breakdown
              </h4>

              <div className="flex items-center justify-start gap-4 my-auto pr-1">
                {/* Donut Chart with Slices Percentages & Dynamic Center */}
                <div className="relative w-24 h-24 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={confidenceData}
                        innerRadius={26}
                        outerRadius={44}
                        paddingAngle={2}
                        dataKey="value"
                        strokeWidth={0}
                        labelLine={false}
                        label={renderConfidencePercentage}
                      >
                        {confidenceData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.color}
                            className="transition-all duration-200 cursor-pointer hover:opacity-80"
                          />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <span className="text-xs font-black text-infra-slate leading-none">
                      {assessment.confidence}%
                    </span>
                    <span className="text-[8px] text-infra-muted font-bold">Overall</span>
                  </div>
                </div>

                {/* Legend: Color with Range only - ample space */}
                <div className="space-y-1.5 text-[10.5px]">
                  {confidenceData.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-infra-slate font-semibold whitespace-nowrap">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 mt-2 border-t border-infra-border text-[10px] text-infra-muted flex items-start gap-1">
                <Info className="w-3 h-3 text-blue-600 shrink-0 mt-0.5" />
                <span className="leading-tight">High confidence indicates reliable detection.</span>
              </div>
            </motion.div>

            {/* Road Condition Interpretation Scale Card */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
            >
              <h4 className="text-xs font-bold text-infra-slate mb-1">
                Road Condition Interpretation
              </h4>

              <div>
                <p className="text-[11px] text-infra-slate leading-tight">
                  The road condition is <strong className="text-red-600 font-bold">{assessment.healthCategory}</strong>.
                </p>
                <p className="text-[10px] text-infra-muted leading-tight mt-0.5">
                  Major issues detected that may require maintenance.
                </p>

                {/* Spectrum Bar with Pointer */}
                <div className="my-2">
                  <div className="h-2 w-full rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500 relative" />
                  <div className="flex justify-between text-[9px] font-mono text-slate-400 mt-1">
                    <span>0</span>
                    <span>20</span>
                    <span>40</span>
                    <span>60</span>
                    <span>80</span>
                    <span>100</span>
                  </div>
                </div>

                {/* Scale Badges */}
                <div className="grid grid-cols-2 gap-x-1.5 gap-y-0.5 text-[9px] text-infra-muted">
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 shrink-0" /> 0-20 Critical
                  </span>
                  <span className="flex items-center gap-1 font-bold text-red-600 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0" /> 21-40 Poor
                  </span>
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" /> 41-60 Moderate
                  </span>
                  <span className="flex items-center gap-1 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" /> 61-80 Good
                  </span>
                  <span className="flex items-center gap-1 col-span-2 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" /> 81-100 Excellent
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Full-Width AI Recommendation Banner - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={scaleUpVariants}
        className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center gap-4"
      >
        <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
          <Wrench className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-xs font-bold text-blue-900 leading-tight">
            AI Recommendation
          </h4>
          <p className="text-xs text-blue-900/80 leading-tight mt-0.5">
            Address potholes and cracks as a priority. Consider resurfacing for worn-out sections to improve road health and prevent further deterioration.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
