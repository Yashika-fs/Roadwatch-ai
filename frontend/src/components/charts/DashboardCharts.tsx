"use client";

import React, { useState, useEffect } from "react";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const RADIAN = Math.PI / 180;

// Custom slice percentage label placed directly on the colored arc
const renderSlicePercentage = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  value,
  percent
}: any) => {
  const radius = innerRadius + (outerRadius - innerRadius) * 0.52;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  if (percent < 0.04) return null; // Avoid overlapping if too small

  return (
    <text
      x={x}
      y={y}
      fill="#FFFFFF"
      textAnchor="middle"
      dominantBaseline="central"
      className="text-[10px] font-black font-mono select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
    >
      {`${Math.round(percent * 100)}%`}
    </text>
  );
};

// Compact custom tooltip for trend line/bar charts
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

// 1. Road Health Distribution Donut Chart
export function RoadHealthDistributionChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [healthData, setHealthData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("http://localhost:8000/api/dashboard/charts/health-distribution")
      .then((res) => res.json())
      .then((data) => {
        setHealthData(data);
        setTotal(data.reduce((acc: number, item: any) => acc + item.value, 0));
      })
      .catch((e) => console.warn(e));
  }, []);

  return (
    <div className="flex flex-col justify-between h-full space-y-3">
      <div className="flex items-center justify-start gap-4 sm:gap-6 my-auto pr-2">
        {/* Clean Donut Chart with percentages on slices and unobstructed center text */}
        <div className="relative w-28 h-28 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={healthData}
                innerRadius={30}
                outerRadius={52}
                paddingAngle={2}
                dataKey="value"
                strokeWidth={0}
                labelLine={false}
                label={renderSlicePercentage}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {healthData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.fill}
                    className="transition-all duration-200 cursor-pointer"
                    style={{
                      opacity: activeIndex === null || activeIndex === index ? 1 : 0.6,
                      transform: activeIndex === index ? "scale(1.04)" : "scale(1)",
                      transformOrigin: "center center",
                    }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Centered Total Count - Never obscured on hover */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-lg font-black text-infra-slate leading-none">
              {activeIndex !== null && total > 0 ? `${Math.round((healthData[activeIndex].value / total) * 100)}%` : total}
            </span>
            <span className="text-[9px] text-infra-muted font-semibold mt-0.5">
              {activeIndex !== null ? "Share" : "Total"}
            </span>
          </div>
        </div>

        {/* Legend List: Color with tier name & range only */}
        <div className="space-y-2 text-xs">
          {healthData.map((item, index) => (
            <div
              key={item.name}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className={`flex items-center gap-2 text-[11px] leading-tight cursor-pointer transition-opacity duration-150 ${activeIndex !== null && activeIndex !== index ? "opacity-40" : "opacity-100"
                }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: item.fill }}
              />
              <span className="text-infra-slate font-semibold whitespace-nowrap">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2.5 border-t border-infra-border text-[11px] text-infra-muted">
        Based on latest assessments
      </div>
    </div>
  );
}

// 2. Road Damage Severity Trend Line Chart
export function RoadDamageSeverityTrendChart() {
  const [trendData, setTrendData] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:8000/api/dashboard/charts/severity-trend")
      .then((res) => res.json())
      .then((data) => setTrendData(data))
      .catch((e) => console.warn(e));
  }, []);

  return (
    <div className="flex flex-col justify-between h-full space-y-3">
      {/* Top Legend */}
      <div className="flex items-center justify-center gap-6 text-[11px]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
          <span className="text-infra-slate font-semibold">High</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span className="text-infra-slate font-semibold">Moderate</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
          <span className="text-infra-slate font-semibold">Low</span>
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="h-36 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
            <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 'auto']} tick={{ fontSize: 10, fill: "#64748B" }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomChartTooltip />} />
            <Line
              type="monotone"
              dataKey="High"
              name="High Severity"
              stroke="#EF4444"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: "#EF4444", strokeWidth: 1, stroke: "#FFF" }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="Moderate"
              name="Moderate Severity"
              stroke="#F59E0B"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: "#F59E0B", strokeWidth: 1, stroke: "#FFF" }}
              activeDot={{ r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="Low"
              name="Low Severity"
              stroke="#22C55E"
              strokeWidth={2.5}
              dot={{ r: 3.5, fill: "#22C55E", strokeWidth: 1, stroke: "#FFF" }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="pt-2.5 border-t border-infra-border text-[11px] text-infra-muted">
        Recent trend data
      </div>
    </div>
  );
}

// 3. Review Status Donut Chart
export function ReviewStatusChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [statusData, setStatusData] = useState<any[]>([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("http://localhost:8000/api/dashboard/charts/review-status")
      .then((res) => res.json())
      .then((data) => {
        setStatusData(data);
        setTotal(data.reduce((acc: number, item: any) => acc + item.count, 0));
      })
      .catch((e) => console.warn(e));
  }, []);

  return (
    <div className="flex flex-col justify-between h-full space-y-3">
      <div className="flex items-center justify-start gap-4 sm:gap-6 my-auto pr-2">
        {/* Donut Chart with percentages on slices */}
        <div className="relative w-28 h-28 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={statusData}
                innerRadius={30}
                outerRadius={52}
                paddingAngle={2}
                dataKey="count"
                strokeWidth={0}
                labelLine={false}
                label={renderSlicePercentage}
                onMouseEnter={(_, index) => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                {statusData.map((entry, index) => (
                  <Cell
                    key={`cell-status-${index}`}
                    fill={entry.color}
                    className="transition-all duration-200 cursor-pointer"
                    style={{
                      opacity: activeIndex === null || activeIndex === index ? 1 : 0.6,
                      transform: activeIndex === index ? "scale(1.04)" : "scale(1)",
                      transformOrigin: "center center",
                    }}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Centered Total Count - Never obscured */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-lg font-black text-infra-slate leading-none">
              {activeIndex !== null && total > 0 ? `${Math.round((statusData[activeIndex].count / total) * 100)}%` : total}
            </span>
            <span className="text-[9px] text-infra-muted font-semibold mt-0.5">
              {activeIndex !== null ? "Share" : "Total"}
            </span>
          </div>
        </div>

        {/* Legend List */}
        <div className="space-y-2 text-xs">
          {statusData.map((item, index) => (
            <div
              key={item.status}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              className={`flex items-center gap-2 text-[11px] leading-tight cursor-pointer transition-opacity duration-150 ${activeIndex !== null && activeIndex !== index ? "opacity-40" : "opacity-100"
                }`}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-infra-slate font-semibold whitespace-nowrap">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-2.5 border-t border-infra-border text-[11px] text-infra-muted">
        Based on all assessments
      </div>
    </div>
  );
}
