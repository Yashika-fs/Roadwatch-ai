"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Download,
  ClipboardList,
  HeartPulse,
  ShieldAlert,
  Wrench,
  Clock,
  TrendingUp,
  TrendingDown,
  LineChart as LineChartIcon,
  ArrowRight,
  SunMedium,
  X,
  Grid,
  Waves,
  ScanLine,
} from "lucide-react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { motion } from "framer-motion";
import {
  VIEWPORT_60,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

const RADIAN = Math.PI / 180;

// Custom slice percentage label placed directly on the colored arc
const renderSlicePercentage = ({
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

  if (value < 4) return null;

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

// Compact custom tooltip for trend area/line/bar charts
const CustomChartTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md text-white px-3 py-1.5 rounded-xl shadow-2xl border border-slate-700 text-xs pointer-events-none z-50 whitespace-nowrap min-w-max">
        {label && <p className="text-[10px] text-slate-400 font-bold mb-0.5">{label}</p>}
        {payload.map((item: any, index: number) => (
          <div key={index} className="flex items-center gap-2 whitespace-nowrap">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: item.color || item.fill || item.stroke }}
            />
            <span className="text-[11px] font-semibold text-slate-200 whitespace-nowrap">
              {item.name}:
            </span>
            <span className="text-[11px] font-bold text-sky-400 font-mono whitespace-nowrap">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function AnalyticsDashboardPage() {
  const [dateRange, setDateRange] = useState("May 1, 2025 - May 20, 2025");
  const [activeHealthIndex, setActiveHealthIndex] = useState<number | null>(null);
  const [activeDamageIndex, setActiveDamageIndex] = useState<number | null>(null);

  // 1. Road Health Score Distribution Data
  const healthDistData = [
    { name: "Excellent (81-100)", value: 18.2, count: 98, color: "#16A34A" },
    { name: "Good (61-80)", value: 32.8, count: 176, color: "#22C55E" },
    { name: "Moderate (41-60)", value: 28.3, count: 152, color: "#EAB308" },
    { name: "Poor (21-40)", value: 14.1, count: 76, color: "#F97316" },
    { name: "Critical (0-20)", value: 6.5, count: 35, color: "#EF4444" },
  ];

  // 2. Road Health Score Trend Data
  const healthTrendData = [
    { date: "May 1", score: 62 },
    { date: "May 5", score: 68 },
    { date: "May 9", score: 65 },
    { date: "May 13", score: 88 },
    { date: "May 17", score: 66 },
    { date: "May 20", score: 85 },
  ];

  // 3. Severity Level Trend Data
  const severityTrendData = [
    { date: "May 1", high: 70, moderate: 35, low: 12 },
    { date: "May 5", high: 74, moderate: 42, low: 14 },
    { date: "May 9", high: 86, moderate: 52, low: 18 },
    { date: "May 13", high: 98, moderate: 58, low: 22 },
    { date: "May 17", high: 82, moderate: 40, low: 16 },
    { date: "May 20", high: 92, moderate: 48, low: 20 },
  ];

  // 4. Damage Type Distribution Data
  const damageDistData = [
    { name: "Potholes", value: 39.9, count: 512, color: "#EF4444", icon: SunMedium },
    { name: "Cracks", value: 27.7, count: 356, color: "#0284C7", icon: X },
    { name: "Surface Wear", value: 17.8, count: 228, color: "#EA580C", icon: Grid },
    { name: "Edge Break", value: 10.0, count: 128, color: "#CA8A04", icon: Waves },
    { name: "Patch Repair", value: 4.7, count: 60, color: "#10B981", icon: ScanLine },
  ];

  // 5. Assessments Over Time Data
  const assessmentsOverTimeData = [
    { period: "May 1-5", count: 92 },
    { period: "May 6-10", count: 118 },
    { period: "May 11-15", count: 156 },
    { period: "May 16-20", count: 171 },
  ];

  // 6. Top 5 Critical Roads
  const topCriticalRoads = [
    { road: "Alpha Road", location: "Sector 70, Noida", score: 18, severity: "Critical" },
    { road: "Delta Street", location: "Sector 33, Ghaziabad", score: 22, severity: "Poor" },
    { road: "MG Road", location: "Sector 15, Noida", score: 28, severity: "Poor" },
    { road: "Beta Avenue", location: "Sector 41, Noida", score: 35, severity: "Poor" },
    { road: "Ring Road", location: "Sector 62, Noida", score: 38, severity: "Poor" },
  ];

  const handleExport = () => {
    alert("Analytics Report exported as CSV successfully.");
  };

  return (
    <div className="space-y-6">
      {/* Top Bar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-infra-slate tracking-tight">
            Analytics Dashboard
          </h1>
          <p className="text-xs text-infra-muted mt-0.5">
            Comprehensive insights and trends from road assessments.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Date Range Selector */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-infra-border bg-white text-xs font-semibold text-infra-slate shadow-2xs cursor-pointer hover:bg-slate-50 transition">
            <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <span className="whitespace-nowrap">{dateRange}</span>
            <span className="text-[10px] text-slate-400">▾</span>
          </div>

          {/* Export Report Button */}
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-infra-border bg-white text-xs font-bold text-infra-slate hover:bg-slate-50 transition shadow-2xs active:scale-98"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="whitespace-nowrap">Export Report</span>
          </button>
        </div>
      </div>

      {/* 5 KPI Metric Cards Strictly in ONE Single Line - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-5 gap-3 lg:gap-3.5 xl:gap-4"
      >
        {/* KPI 1: Total Assessments */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
              <ClipboardList className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Total Assessments
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-infra-slate mt-1 leading-tight">
                537
              </h3>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">12% vs last month</span>
          </div>
        </motion.div>

        {/* KPI 2: Average Road Health */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
              <HeartPulse className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Average Road Health
              </p>
              <div className="flex items-baseline gap-1 mt-1">
                <h3 className="text-xl sm:text-2xl font-black text-infra-slate leading-tight">
                  76
                </h3>
                <span className="text-[10px] text-slate-400 font-medium">/ 100</span>
              </div>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">8% vs last month</span>
          </div>
        </motion.div>

        {/* KPI 3: Critical Roads */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0 border border-red-100">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Critical Roads
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-infra-slate mt-1 leading-tight">
                42
              </h3>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-red-600 tracking-tight">
            <TrendingDown className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">5% vs last month</span>
          </div>
        </motion.div>

        {/* KPI 4: Total Damage Issues */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 border border-orange-100">
              <Wrench className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Total Damage Issues
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-infra-slate mt-1 leading-tight">
                1,284
              </h3>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">14% vs last month</span>
          </div>
        </motion.div>

        {/* KPI 5: Pending Reviews */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100">
              <Clock className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Pending Reviews
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-infra-slate mt-1 leading-tight">
                16
              </h3>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingDown className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">11% vs last month</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Middle Row (3 Chart Cards in 3 Columns) - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
      >
        {/* Chart 1: Road Health Score Distribution */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[300px]"
        >
          <h3 className="text-sm font-bold text-infra-slate mb-2">
            Road Health Score Distribution
          </h3>

          <div className="flex items-center justify-start gap-4 sm:gap-6 my-auto pr-2">
            {/* Donut Chart with percentages on slices and unobstructed dynamic center text */}
            <div className="relative w-28 h-28 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthDistData}
                    innerRadius={30}
                    outerRadius={52}
                    paddingAngle={2}
                    dataKey="value"
                    strokeWidth={0}
                    labelLine={false}
                    label={renderSlicePercentage}
                    onMouseEnter={(_, index) => setActiveHealthIndex(index)}
                    onMouseLeave={() => setActiveHealthIndex(null)}
                  >
                    {healthDistData.map((entry, index) => (
                      <Cell
                        key={`cell-h-${index}`}
                        fill={entry.color}
                        className="transition-all duration-200 cursor-pointer"
                        style={{
                          opacity: activeHealthIndex === null || activeHealthIndex === index ? 1 : 0.6,
                          transform: activeHealthIndex === index ? "scale(1.04)" : "scale(1)",
                          transformOrigin: "center center",
                        }}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Centered Total Count - Never covered by tooltips */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-lg font-black text-infra-slate leading-none">
                  {activeHealthIndex !== null ? `${healthDistData[activeHealthIndex].value}%` : "537"}
                </span>
                <span className="text-[9px] text-infra-muted font-semibold mt-0.5">
                  {activeHealthIndex !== null ? "Share" : "Total"}
                </span>
              </div>
            </div>

            {/* Legend: Color with tier and range only */}
            <div className="space-y-2 text-xs">
              {healthDistData.map((item, index) => (
                <div
                  key={item.name}
                  onMouseEnter={() => setActiveHealthIndex(index)}
                  onMouseLeave={() => setActiveHealthIndex(null)}
                  className={`flex items-center gap-2 text-[11px] leading-tight cursor-pointer transition-opacity duration-150 ${
                    activeHealthIndex !== null && activeHealthIndex !== index ? "opacity-40" : "opacity-100"
                  }`}
                >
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
        </motion.div>

        {/* Chart 2: Road Health Score Trend */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[300px]"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-infra-slate">
              Road Health Score Trend
            </h3>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-600">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>Average Score</span>
            </div>
          </div>

          <div className="h-48 w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="healthScoreArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} ticks={[0, 20, 40, 60, 80, 100]} tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomChartTooltip />} />
                <Area
                  type="monotone"
                  dataKey="score"
                  name="Average Score"
                  stroke="#2563EB"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#healthScoreArea)"
                  dot={{ r: 3.5, fill: "#2563EB", strokeWidth: 1, stroke: "#FFF" }}
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Chart 3: Severity Level Trend */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[300px]"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-infra-slate">
              Severity Level Trend
            </h3>
            <div className="flex items-center gap-3 text-[11px] font-semibold">
              <span className="flex items-center gap-1 text-red-600">
                <span className="w-2 h-2 rounded-full bg-red-600" /> High
              </span>
              <span className="flex items-center gap-1 text-amber-500">
                <span className="w-2 h-2 rounded-full bg-amber-500" /> Med
              </span>
              <span className="flex items-center gap-1 text-emerald-600">
                <span className="w-2 h-2 rounded-full bg-emerald-600" /> Low
              </span>
            </div>
          </div>

          <div className="h-48 w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={severityTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="date" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 40]} ticks={[0, 10, 20, 30, 40]} tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomChartTooltip />} />
                <Line
                  type="monotone"
                  dataKey="high"
                  name="High"
                  stroke="#EF4444"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#EF4444" }}
                />
                <Line
                  type="monotone"
                  dataKey="medium"
                  name="Moderate"
                  stroke="#F59E0B"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#F59E0B" }}
                />
                <Line
                  type="monotone"
                  dataKey="low"
                  name="Low"
                  stroke="#10B981"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#10B981" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </motion.div>

      {/* Lower Row (3 Cards: Damage Breakdown, Assessments Over Time, Top Critical Roads) - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
      >
        {/* Card 4: Damage Type Breakdown */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[300px]"
        >
          <h3 className="text-sm font-bold text-infra-slate mb-2">
            Damage Type Breakdown
          </h3>

          <div className="flex items-center justify-start gap-4 sm:gap-6 my-auto pr-2">
            {/* Donut Chart with percentages on slices and unobstructed dynamic center text */}
            <div className="relative w-28 h-28 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={damageDistData}
                    innerRadius={30}
                    outerRadius={52}
                    paddingAngle={2}
                    dataKey="value"
                    strokeWidth={0}
                    labelLine={false}
                    label={renderSlicePercentage}
                    onMouseEnter={(_, index) => setActiveDamageIndex(index)}
                    onMouseLeave={() => setActiveDamageIndex(null)}
                  >
                    {damageDistData.map((entry, index) => (
                      <Cell
                        key={`cell-d-${index}`}
                        fill={entry.color}
                        className="transition-all duration-200 cursor-pointer"
                        style={{
                          opacity: activeDamageIndex === null || activeDamageIndex === index ? 1 : 0.6,
                          transform: activeDamageIndex === index ? "scale(1.04)" : "scale(1)",
                          transformOrigin: "center center",
                        }}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Centered Total Count - Never covered by tooltips */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-lg font-black text-infra-slate leading-none">
                  {activeDamageIndex !== null ? `${damageDistData[activeDamageIndex].value}%` : "1,284"}
                </span>
                <span className="text-[9px] text-infra-muted font-semibold mt-0.5">
                  {activeDamageIndex !== null ? "Share" : "Total"}
                </span>
              </div>
            </div>

            {/* Legend: Color with icon and type name only */}
            <div className="space-y-2 text-xs">
              {damageDistData.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    onMouseEnter={() => setActiveDamageIndex(index)}
                    onMouseLeave={() => setActiveDamageIndex(null)}
                    className={`flex items-center gap-2 text-[11px] leading-tight cursor-pointer transition-opacity duration-150 ${
                      activeDamageIndex !== null && activeDamageIndex !== index ? "opacity-40" : "opacity-100"
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: item.color }}
                    />
                    <Icon className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    <span className="text-infra-slate font-semibold whitespace-nowrap">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Card 5: Assessments Over Time (Bar Chart) */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[300px]"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-bold text-infra-slate">
              Assessments Over Time
            </h3>
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-blue-600">
              <span className="w-2.5 h-2.5 bg-blue-600 rounded-sm" />
              <span>Assessments</span>
            </div>
          </div>

          <div className="h-48 w-full my-auto">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={assessmentsOverTimeData} margin={{ top: 20, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="period" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 200]} ticks={[0, 40, 80, 120, 160, 200]} tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomChartTooltip />} />
                <Bar
                  dataKey="count"
                  name="Assessments"
                  fill="#2563EB"
                  radius={[6, 6, 0, 0]}
                  label={{
                    position: "top",
                    fill: "#0F172A",
                    fontSize: 11,
                    fontWeight: "bold",
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Card 6: Top 5 Roads by Lowest Health Score */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between min-h-[300px]"
        >
          <h3 className="text-sm font-bold text-infra-slate mb-2">
            Top 5 Roads by Lowest Health Score
          </h3>

          <div className="overflow-x-auto my-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-infra-border text-[10px] font-bold text-infra-muted uppercase tracking-wider">
                  <th className="pb-2">Road Name</th>
                  <th className="pb-2">Location</th>
                  <th className="pb-2 text-center">Health Score</th>
                  <th className="pb-2 text-right">Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-infra-border">
                {topCriticalRoads.map((road) => (
                  <tr key={road.road} className="hover:bg-slate-50/50">
                    <td className="py-2.5 font-bold text-infra-slate text-[11px] whitespace-nowrap">
                      {road.road}
                    </td>
                    <td className="py-2.5 text-infra-muted text-[10px] whitespace-nowrap">
                      {road.location}
                    </td>
                    <td className="py-2.5 text-center font-bold text-red-600 font-mono text-[11px] whitespace-nowrap">
                      {road.score} / 100
                    </td>
                    <td className="py-2.5 text-right whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          road.severity === "Critical"
                            ? "bg-red-100 text-red-700"
                            : "bg-red-50 text-red-600 border border-red-100"
                        }`}
                      >
                        {road.severity}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Row: Key Insight Banner - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={scaleUpVariants}
        className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-500/20">
            <LineChartIcon className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-infra-slate leading-tight">
              Key Insight
            </h4>
            <p className="text-xs text-blue-900/80 leading-tight mt-0.5">
              Road health has improved by <strong>8%</strong> compared to the previous period.
            </p>
            <p className="text-[11px] text-infra-muted leading-tight mt-0.5">
              Focus on critical roads and high-severity issues for better infrastructure.
            </p>
          </div>
        </div>

        <Link href="/reports">
          <button className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-infra-border text-xs font-bold text-[#2563EB] hover:bg-blue-50 hover:border-blue-200 transition shadow-2xs whitespace-nowrap active:scale-98">
            <span>View All Reports</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </Link>
      </motion.div>
    </div>
  );
}
