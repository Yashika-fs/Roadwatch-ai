"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Calendar,
  Filter,
  Download,
  Eye,
  MoreVertical,
  Plus,
  RotateCcw,
  FileText,
  Info,
  ChevronLeft,
  ChevronRight,
  SunMedium,
  X,
  Grid,
  Waves,
  ScanLine,
  SlidersHorizontal,
} from "lucide-react";
import { useAssessment } from "@/context/AssessmentContext";
import { Report } from "@/types";
import { motion } from "framer-motion";
import {
  VIEWPORT_60,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

export default function ReportHistoryPage() {
  const { reports, isLoaded } = useAssessment();

  const [searchTerm, setSearchTerm] = useState("");
  const [healthFilter, setHealthFilter] = useState("All");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [damageTypeFilter, setDamageTypeFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      // Search
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesName = report.roadName.toLowerCase().includes(query);
        const matchesLoc = report.location.toLowerCase().includes(query);
        const matchesId = report.id.toLowerCase().includes(query);
        if (!matchesName && !matchesLoc && !matchesId) return false;
      }

      // Health Score Filter
      if (healthFilter !== "All") {
        if (healthFilter === "Excellent" && report.healthScore < 81) return false;
        if (healthFilter === "Good" && (report.healthScore < 61 || report.healthScore > 80)) return false;
        if (healthFilter === "Moderate" && (report.healthScore < 41 || report.healthScore > 60)) return false;
        if (healthFilter === "Poor" && report.healthScore > 40) return false;
      }

      // Severity Filter
      if (severityFilter !== "All") {
        if (report.severity.toLowerCase() !== severityFilter.toLowerCase()) return false;
      }

      // Damage Type Filter
      if (damageTypeFilter !== "All") {
        const hasType = report.damages.some(
          (d) => d.type.toLowerCase() === damageTypeFilter.toLowerCase()
        );
        if (!hasType) return false;
      }

      return true;
    });
  }, [reports, searchTerm, healthFilter, severityFilter, damageTypeFilter]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setHealthFilter("All");
    setSeverityFilter("All");
    setDamageTypeFilter("All");
  };

  const handleExportCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      "Report ID,Road Name,Location,Health Score,Severity,Assessment Date\n" +
      filteredReports
        .map(
          (r) =>
            `${r.id},"${r.roadName}","${r.location}",${r.healthScore},${r.severity},${new Date(r.createdAt).toLocaleString()}`
        )
        .join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `roadwatch-reports-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper to render mini damage type icons matching mockup
  const renderDamageIcons = (report: Report) => {
    const types = Array.from(new Set(report.damages.map((d) => d.type)));
    const visibleTypes = types.slice(0, 3);
    const remainingCount = types.length - visibleTypes.length;

    return (
      <div className="flex items-center gap-1.5">
        {visibleTypes.map((type) => {
          switch (type) {
            case "Pothole":
              return (
                <span
                  key={type}
                  title="Pothole"
                  className="w-6 h-6 rounded-md bg-red-50 text-red-600 border border-red-200 flex items-center justify-center text-xs"
                >
                  <SunMedium className="w-3.5 h-3.5" />
                </span>
              );
            case "Crack":
              return (
                <span
                  key={type}
                  title="Crack"
                  className="w-6 h-6 rounded-md bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center text-xs"
                >
                  <X className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              );
            case "Surface Wear":
              return (
                <span
                  key={type}
                  title="Surface Wear"
                  className="w-6 h-6 rounded-md bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center text-xs"
                >
                  <Grid className="w-3.5 h-3.5" />
                </span>
              );
            case "Edge Damage":
              return (
                <span
                  key={type}
                  title="Edge Damage"
                  className="w-6 h-6 rounded-md bg-teal-50 text-teal-600 border border-teal-200 flex items-center justify-center text-xs"
                >
                  <Waves className="w-3.5 h-3.5" />
                </span>
              );
            case "Patch Repair":
              return (
                <span
                  key={type}
                  title="Patch Repair"
                  className="w-6 h-6 rounded-md bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center text-xs"
                >
                  <ScanLine className="w-3.5 h-3.5" />
                </span>
              );
            default:
              return null;
          }
        })}

        {remainingCount > 0 && (
          <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded-md">
            +{remainingCount}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Header Row with Action Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#2563EB] flex items-center justify-center border border-blue-100">
              <FileText className="w-4 h-4" />
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-infra-slate tracking-tight">
              Report History
            </h1>
          </div>
          <p className="text-xs text-infra-muted mt-1">
            View, search and manage all saved assessment reports.
          </p>
        </div>

        <Link href="/assess">
          <button className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition active:scale-[0.98]">
            <Plus className="w-4 h-4" />
            <span>New Assessment</span>
          </button>
        </Link>
      </div>

      {/* Filter Control Bar - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={fadeInUpVariants}
        className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 items-end">
          {/* Search */}
          <div className="lg:col-span-2 space-y-1.5">
            <label className="block text-[11px] font-bold text-infra-slate">
              Search
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by road name, location or report ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-3.5 pr-9 py-2 rounded-xl border border-infra-border bg-white text-xs text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent transition placeholder:text-slate-400"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
            </div>
          </div>

          {/* Date Range */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-infra-slate">
              Date Range
            </label>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-infra-border bg-slate-50/50 text-xs text-infra-slate cursor-pointer">
              <Calendar className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate text-[11px]">Apr 20, 2025 - May 20, 2025</span>
            </div>
          </div>

          {/* Health Score */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-infra-slate">
              Health Score
            </label>
            <select
              value={healthFilter}
              onChange={(e) => setHealthFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-infra-border bg-white text-xs text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent cursor-pointer"
            >
              <option value="All">All Health Scores</option>
              <option value="Excellent">Excellent (81-100)</option>
              <option value="Good">Good (61-80)</option>
              <option value="Moderate">Moderate (41-60)</option>
              <option value="Poor">Poor (0-40)</option>
            </select>
          </div>

          {/* Severity Level */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-infra-slate">
              Severity Level
            </label>
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-infra-border bg-white text-xs text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent cursor-pointer"
            >
              <option value="All">All Severities</option>
              <option value="High">High</option>
              <option value="Moderate">Moderate</option>
              <option value="Low">Low</option>
            </select>
          </div>

          {/* Damage Type */}
          <div className="space-y-1.5">
            <label className="block text-[11px] font-bold text-infra-slate">
              Damage Type
            </label>
            <select
              value={damageTypeFilter}
              onChange={(e) => setDamageTypeFilter(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-infra-border bg-white text-xs text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent cursor-pointer"
            >
              <option value="All">All Damage Types</option>
              <option value="Pothole">Pothole</option>
              <option value="Crack">Crack</option>
              <option value="Surface Wear">Surface Wear</option>
              <option value="Edge Damage">Edge Damage</option>
              <option value="Patch Repair">Patch Repair</option>
            </select>
          </div>
        </div>

        {/* Filter Clear Action */}
        <div className="flex justify-end pt-1">
          <button
            onClick={handleClearFilters}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-[#2563EB] font-semibold transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Filters</span>
          </button>
        </div>
      </motion.div>

      {/* Main Reports Table Card - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={fadeInUpVariants}
        className="bg-white rounded-2xl border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-infra-border bg-slate-50/75 text-[11px] font-bold text-infra-muted uppercase tracking-wider">
                <th className="py-3.5 px-4 font-bold"></th>
                <th className="py-3.5 px-4 font-bold">Report ID</th>
                <th className="py-3.5 px-4 font-bold">Road Name</th>
                <th className="py-3.5 px-4 font-bold">Location</th>
                <th className="py-3.5 px-4 font-bold text-center">Health Score</th>
                <th className="py-3.5 px-4 font-bold text-center">Severity</th>
                <th className="py-3.5 px-4 font-bold">Damage Types</th>
                <th className="py-3.5 px-4 font-bold">Assessment Date</th>
                <th className="py-3.5 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-infra-border">
              {filteredReports.map((report) => (
                <tr
                  key={report.id}
                  className="hover:bg-blue-50/30 transition-colors group"
                >
                  {/* Thumbnail */}
                  <td className="py-3 px-4 w-16">
                    <div className="w-12 h-9 rounded-lg overflow-hidden bg-slate-900 border border-infra-border shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={report.image || "/images/hero-road.jpg"}
                        alt={report.roadName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>

                  {/* Report ID */}
                  <td className="py-3 px-4 font-bold text-[#2563EB] font-mono">
                    <Link
                      href={`/assessment/${report.assessmentId || report.id}`}
                      className="hover:underline"
                    >
                      {report.id}
                    </Link>
                  </td>

                  {/* Road Name */}
                  <td className="py-3 px-4 font-bold text-infra-slate">
                    {report.roadName}
                  </td>

                  {/* Location */}
                  <td className="py-3 px-4 text-infra-muted">
                    {report.location}
                  </td>

                  {/* Health Score */}
                  <td className="py-3 px-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className="font-bold text-infra-slate font-mono">
                        {report.healthScore} / 100
                      </span>
                      <span
                        className={`text-[10px] font-bold mt-0.5 ${
                          report.healthScore <= 40
                            ? "text-red-600"
                            : report.healthScore <= 60
                            ? "text-amber-600"
                            : report.healthScore <= 80
                            ? "text-emerald-600"
                            : "text-emerald-600"
                        }`}
                      >
                        {report.healthCategory}
                      </span>
                    </div>
                  </td>

                  {/* Severity */}
                  <td className="py-3 px-4 text-center">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        report.severity.toLowerCase() === "high" ||
                        report.severity.toLowerCase() === "critical"
                          ? "bg-red-50 text-red-600 border border-red-100"
                          : report.severity.toLowerCase() === "moderate" ||
                            report.severity.toLowerCase() === "medium"
                          ? "bg-amber-50 text-amber-700 border border-amber-100"
                          : "bg-emerald-50 text-emerald-700 border border-emerald-100"
                      }`}
                    >
                      {report.severity}
                    </span>
                  </td>

                  {/* Damage Types */}
                  <td className="py-3 px-4">
                    {renderDamageIcons(report)}
                  </td>

                  {/* Assessment Date */}
                  <td className="py-3 px-4 text-xs text-infra-slate">
                    <span className="font-medium block">
                      {new Date(report.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="text-[10px] text-infra-muted font-mono block">
                      {new Date(report.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link href={`/assessment/${report.assessmentId || report.id}`}>
                        <button
                          title="View Details"
                          className="w-7 h-7 rounded-lg border border-infra-border bg-white text-slate-600 hover:text-[#2563EB] hover:border-blue-200 flex items-center justify-center transition shadow-2xs"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                      </Link>

                      <button
                        onClick={() => alert(`Actions for ${report.id}`)}
                        className="w-7 h-7 rounded-lg border border-infra-border bg-white text-slate-600 hover:text-slate-900 flex items-center justify-center transition shadow-2xs"
                      >
                        <MoreVertical className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer with Pagination & Export CSV */}
        <div className="p-4 border-t border-infra-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
          <span className="text-infra-muted font-medium">
            Showing 1 to {filteredReports.length} of 128 reports
          </span>

          <div className="flex items-center gap-3">
            {/* Pagination Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-7 h-7 rounded-lg border border-infra-border bg-white text-slate-600 hover:bg-slate-50 flex items-center justify-center text-xs"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>

              <button className="w-7 h-7 rounded-lg bg-[#2563EB] text-white font-bold flex items-center justify-center text-xs shadow-xs">
                1
              </button>
              <button className="w-7 h-7 rounded-lg border border-infra-border bg-white text-slate-700 hover:bg-slate-50 font-semibold flex items-center justify-center text-xs">
                2
              </button>
              <button className="w-7 h-7 rounded-lg border border-infra-border bg-white text-slate-700 hover:bg-slate-50 font-semibold flex items-center justify-center text-xs">
                3
              </button>
              <span className="px-1 text-slate-400">...</span>
              <button className="w-7 h-7 rounded-lg border border-infra-border bg-white text-slate-700 hover:bg-slate-50 font-semibold flex items-center justify-center text-xs">
                19
              </button>

              <button
                onClick={() => setCurrentPage((p) => p + 1)}
                className="w-7 h-7 rounded-lg border border-infra-border bg-white text-slate-600 hover:bg-slate-50 flex items-center justify-center text-xs"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Export CSV Button */}
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-infra-border bg-white text-xs font-semibold text-infra-slate hover:bg-slate-50 transition shadow-2xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Bottom Row: Damage Type Legend + Info Box - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5"
      >
        {/* Left: Damage Type Legend Card (7 cols) */}
        <motion.div
          variants={fadeInUpVariants}
          className="lg:col-span-7 bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-3"
        >
          <h3 className="text-xs font-bold text-infra-slate">
            Damage Type Legend
          </h3>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            {/* Pothole */}
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-md bg-red-50 text-red-600 border border-red-200 flex items-center justify-center text-xs">
                <SunMedium className="w-3.5 h-3.5" />
              </span>
              <span className="text-infra-slate font-medium">Pothole</span>
            </div>

            {/* Crack */}
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-md bg-orange-50 text-orange-600 border border-orange-200 flex items-center justify-center text-xs">
                <X className="w-3.5 h-3.5 stroke-[2.5]" />
              </span>
              <span className="text-infra-slate font-medium">Crack</span>
            </div>

            {/* Surface Wear */}
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-md bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center text-xs">
                <Grid className="w-3.5 h-3.5" />
              </span>
              <span className="text-infra-slate font-medium">Surface Wear</span>
            </div>

            {/* Edge Damage */}
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-md bg-teal-50 text-teal-600 border border-teal-200 flex items-center justify-center text-xs">
                <Waves className="w-3.5 h-3.5" />
              </span>
              <span className="text-infra-slate font-medium">Edge Damage</span>
            </div>

            {/* Patch Repair */}
            <div className="flex items-center gap-1.5">
              <span className="w-6 h-6 rounded-md bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center text-xs">
                <ScanLine className="w-3.5 h-3.5" />
              </span>
              <span className="text-infra-slate font-medium">Patch Repair</span>
            </div>
          </div>
        </motion.div>

        {/* Right: Info Banner (5 cols) */}
        <motion.div
          variants={fadeInUpVariants}
          className="lg:col-span-5 p-4 rounded-2xl bg-blue-50/70 border border-blue-100 flex items-center gap-3 text-xs text-blue-900/80"
        >
          <Info className="w-5 h-5 text-blue-600 shrink-0" />
          <p className="leading-relaxed">
            Health score is calculated on a scale of 0 - 100. Higher score indicates better road condition.
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
