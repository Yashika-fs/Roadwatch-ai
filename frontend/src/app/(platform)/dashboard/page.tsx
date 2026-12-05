"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ClipboardList,
  HeartPulse,
  ShieldAlert,
  Car,
  FileText,
  TrendingUp,
  Eye,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAssessment } from "@/context/AssessmentContext";
import {
  RoadHealthDistributionChart,
  RoadDamageSeverityTrendChart,
  ReviewStatusChart,
} from "@/components/charts/DashboardCharts";
import {
  VIEWPORT_60,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

export default function DashboardOverviewPage() {
  const { reports } = useAssessment();
  const [currentPage, setCurrentPage] = useState(1);
  const [stats, setStats] = useState({
    totalAssessments: 0,
    averageRoadHealth: 0,
    criticalRoads: 0,
    moderateRoads: 0,
    pendingReports: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:8000/api/dashboard/stats");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (e) {
        console.warn("Failed to fetch dashboard stats", e);
      }
    };
    fetchStats();
  }, [reports]);

  return (
    <div className="space-y-6">
      {/* 5 KPI Metric Cards Strictly in ONE Single Line */}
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
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between overflow-hidden"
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
                {stats.totalAssessments}
              </h3>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">12% from last month</span>
          </div>
        </motion.div>

        {/* KPI 2: Average Road Health */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between overflow-hidden"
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
                  {stats.averageRoadHealth}
                </h3>
                <span className="text-[10px] text-slate-400 font-medium">/ 100</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 block mt-0.5 whitespace-nowrap">
                Good
              </span>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">8% from last month</span>
          </div>
        </motion.div>

        {/* KPI 3: Critical Roads */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 border border-orange-100">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Critical Roads
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-infra-slate mt-1 leading-tight">
                {stats.criticalRoads}
              </h3>
              <span className="text-[10px] font-semibold text-red-600 block mt-0.5 whitespace-nowrap">
                Needs immediate attention
              </span>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">7% from last month</span>
          </div>
        </motion.div>

        {/* KPI 4: Moderate Roads */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100">
              <Car className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Moderate Roads
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-infra-slate mt-1 leading-tight">
                {stats.moderateRoads}
              </h3>
              <span className="text-[10px] font-semibold text-amber-700 block mt-0.5 whitespace-nowrap">
                Requires maintenance
              </span>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">10% from last month</span>
          </div>
        </motion.div>

        {/* KPI 5: Pending Reports */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-3.5 sm:p-4 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_25px_rgba(0,0,0,0.06)] hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between overflow-hidden"
        >
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-100">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-semibold text-infra-muted leading-tight whitespace-nowrap">
                Pending Reports
              </p>
              <h3 className="text-xl sm:text-2xl font-black text-infra-slate mt-1 leading-tight">
                {stats.pendingReports}
              </h3>
              <span className="text-[10px] font-semibold text-blue-600 block mt-0.5 whitespace-nowrap">
                Awaiting admin review
              </span>
            </div>
          </div>
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center gap-1 text-[10px] font-semibold text-emerald-600 tracking-tight">
            <TrendingUp className="w-3 h-3 shrink-0" />
            <span className="whitespace-nowrap">5% from last month</span>
          </div>
        </motion.div>
      </motion.div>

      {/* 3 Charts Grid Row (Strictly in ONE Single Horizontal Row) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Chart 1: Road Health Distribution */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-6 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-bold text-infra-slate">
              Road Health Distribution
            </h4>
          </div>
          <RoadHealthDistributionChart />
        </motion.div>

        {/* Chart 2: Road Damage Severity Trend */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-6 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between"
        >
          <h4 className="text-sm font-bold text-infra-slate mb-3">
            Road Damage Severity Trend
          </h4>
          <RoadDamageSeverityTrendChart />
        </motion.div>

        {/* Chart 3: Review Status */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-6 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between"
        >
          <h4 className="text-sm font-bold text-infra-slate mb-3">
            Review Status
          </h4>
          <ReviewStatusChart />
        </motion.div>
      </motion.div>

      {/* Recent Assessments Table Card */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={fadeInUpVariants}
        className="bg-white rounded-2xl border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden"
      >
        {/* Card Header */}
        <div className="p-6 border-b border-infra-border flex items-center justify-between">
          <h3 className="text-base font-bold text-infra-slate">
            Recent Assessments
          </h3>
          <Link
            href="/reports"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-infra-border text-xs font-semibold text-brand-primary hover:bg-slate-50 transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>View All Reports</span>
          </Link>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-infra-border bg-slate-50/75 text-[11px] font-bold text-infra-muted uppercase tracking-wider">
                <th className="py-3.5 px-6">Report ID</th>
                <th className="py-3.5 px-6">Road Name</th>
                <th className="py-3.5 px-6">Location</th>
                <th className="py-3.5 px-6 text-center">Health Score</th>
                <th className="py-3.5 px-6 text-center">Severity</th>
                <th className="py-3.5 px-6 text-center">Status</th>
                <th className="py-3.5 px-6">Assessment Date</th>
                <th className="py-3.5 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-infra-border text-xs">
              {reports.slice((currentPage - 1) * 5, currentPage * 5).map((row) => (
                <tr
                  key={row.id}
                  className="hover:bg-slate-50/80 transition-colors"
                >
                  <td className="py-4 px-6 font-mono font-bold text-slate-700 text-xs">
                    {row.id}
                  </td>
                  <td className="py-4 px-6 font-semibold text-infra-slate">
                    {row.roadName}
                  </td>
                  <td className="py-4 px-6 text-infra-muted font-medium">
                    {row.location}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${row.healthCategory === 'Excellent' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : row.healthCategory === 'Good' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : row.healthCategory === 'Moderate' ? 'bg-amber-50 text-amber-700 border border-amber-200' : row.healthCategory === 'Poor' ? 'bg-orange-50 text-orange-700 border border-orange-200' : 'bg-red-50 text-red-600 border border-red-200'}`}
                    >
                      {row.healthScore} / 100
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${row.severity === 'Low' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : row.severity === 'Medium' || row.severity === 'Moderate' ? 'bg-amber-50 text-amber-700 border border-amber-200' : row.severity === 'High' ? 'bg-orange-50 text-orange-700 border border-orange-200' : 'bg-red-50 text-red-600 border border-red-200'}`}
                    >
                      {row.severity}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${row.status === 'Approved' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : row.status === 'Pending Review' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-amber-50 text-amber-800 border border-amber-200'}`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-infra-muted font-medium">
                    {new Date(row.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-4 px-6 text-center">
                    <Link href={`/assessment/${row.assessmentId}`}>
                      <button
                        title="View Assessment Scan"
                        className="w-8 h-8 rounded-full bg-blue-50 text-brand-primary hover:bg-blue-100 flex items-center justify-center mx-auto transition"
                      >
                        <Eye className="w-4 h-4 text-blue-600" />
                      </button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer with Pagination matching mockup */}
        <div className="p-4 border-t border-infra-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-infra-muted">
          <span>Showing {(currentPage - 1) * 5 + 1} to {Math.min(currentPage * 5, reports.length)} of {reports.length} reports</span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              className="w-7 h-7 rounded-lg border border-infra-border flex items-center justify-center hover:bg-slate-100 text-slate-600 transition"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setCurrentPage(1)}
              className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center transition ${
                currentPage === 1
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "border border-infra-border hover:bg-slate-100 text-slate-700"
              }`}
            >
              1
            </button>
            <button
              onClick={() => setCurrentPage(2)}
              className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center transition ${
                currentPage === 2
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "border border-infra-border hover:bg-slate-100 text-slate-700"
              }`}
            >
              2
            </button>
            <button
              onClick={() => setCurrentPage(3)}
              className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center transition ${
                currentPage === 3
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "border border-infra-border hover:bg-slate-100 text-slate-700"
              }`}
            >
              3
            </button>
            <span className="px-1 text-slate-400 font-mono">...</span>
            <button
              onClick={() => setCurrentPage(108)}
              className={`w-7 h-7 rounded-lg font-semibold text-xs flex items-center justify-center transition ${
                currentPage === 108
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "border border-infra-border hover:bg-slate-100 text-slate-700"
              }`}
            >
              108
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(108, currentPage + 1))}
              className="w-7 h-7 rounded-lg border border-infra-border flex items-center justify-center hover:bg-slate-100 text-slate-600 transition"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
