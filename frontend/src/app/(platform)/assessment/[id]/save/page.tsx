"use client";

import React, { useState, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Calendar,
  Clock,
  Save,
  Sparkles,
  HeartPulse,
  AlertTriangle,
  Target,
  Info,
} from "lucide-react";
import { motion } from "framer-motion";
import { useAssessment } from "@/context/AssessmentContext";
import { AssessmentStepper } from "@/components/assessment/AssessmentStepper";
import { HalfGauge } from "@/components/assessment/HalfGauge";
import { Assessment } from "@/types";
import {
  VIEWPORT_CONFIG,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

export default function SaveAssessmentReportPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const router = useRouter();
  const { getAssessmentById, saveReport } = useAssessment();

  const assessment: Assessment = getAssessmentById(resolvedParams.id) || {
    id: "asm-0537",
    image: "/images/hero-road.jpg",
    createdAt: new Date().toISOString(),
    healthScore: 42,
    healthCategory: "Poor" as const,
    severity: "High" as const,
    confidence: 94,
    damageCount: 6,
    damages: [],
    roadName: "MG Road",
    location: "Sector 15",
    description: "",
    isSaved: false,
  };

  const [roadName, setRoadName] = useState(assessment.roadName || "MG Road");
  const [location, setLocation] = useState(assessment.location || "Sector 15");
  const [description, setDescription] = useState(assessment.description || "");
  const [assessmentDate, setAssessmentDate] = useState("May 20, 2025");
  const [assessmentTime, setAssessmentTime] = useState("10:24 AM");
  const [tags, setTags] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roadName.trim() || !location.trim()) {
      alert("Please provide road name and location.");
      return;
    }

    setIsSubmitting(true);
    saveReport({
      assessmentId: assessment.id,
      roadName: roadName.trim(),
      location: location.trim(),
      description: description.trim() || "Road infrastructure assessment report logged into system.",
      healthScore: assessment.healthScore,
      healthCategory: assessment.healthCategory,
      severity: assessment.severity,
      damageCount: assessment.damageCount,
      confidence: assessment.confidence,
      image: assessment.image,
      damages: assessment.damages,
    });

    setTimeout(() => {
      router.push("/reports");
    }, 500);
  };

  return (
    <div className="space-y-6">
      {/* Top Stepper */}
      <div className="space-y-1">
        <AssessmentStepper currentStep={4} />
      </div>

      {/* Main Grid: Form Left (7 cols) | Summary Right (5 cols) */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        {/* ================= LEFT: Report Information Form (7 Cols) ================= */}
        <motion.div variants={fadeInUpVariants} className="lg:col-span-7">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-6">
            <h3 className="text-base font-bold text-infra-slate">
              Report Information
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Field 1: Road Name */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-infra-slate">
                  Road Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter road name"
                  value={roadName}
                  onChange={(e) => setRoadName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-infra-border bg-white text-xs sm:text-sm text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition shadow-2xs placeholder:text-slate-400"
                />
              </div>

              {/* Field 2: Location / Area */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-infra-slate">
                  Location / Area <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter location or area"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-infra-border bg-white text-xs sm:text-sm text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition shadow-2xs placeholder:text-slate-400"
                />
              </div>

              {/* Field 3: Description */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-infra-slate">
                    Description (Optional)
                  </label>
                  <span className="text-[10px] text-slate-400 font-mono">
                    {description.length} / 250
                  </span>
                </div>
                <textarea
                  rows={4}
                  maxLength={250}
                  placeholder="Enter description of the road condition"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-infra-border bg-white text-xs sm:text-sm text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition shadow-2xs resize-none placeholder:text-slate-400"
                />
              </div>

              {/* Field 4: Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Date */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-infra-slate">
                    Assessment Date <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      value={assessmentDate}
                      onChange={(e) => setAssessmentDate(e.target.value)}
                      className="w-full pl-3.5 pr-9 py-2.5 rounded-xl border border-infra-border bg-white text-xs sm:text-sm text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition shadow-2xs"
                    />
                    <Calendar className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>

                {/* Time */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-infra-slate">
                    Time (Optional)
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={assessmentTime}
                      onChange={(e) => setAssessmentTime(e.target.value)}
                      className="w-full pl-3.5 pr-9 py-2.5 rounded-xl border border-infra-border bg-white text-xs sm:text-sm text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition shadow-2xs"
                    />
                    <Clock className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Field 5: Tags */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-infra-slate">
                  Tags (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Add tags (e.g. highway, urban, commercial)"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-infra-border bg-white text-xs sm:text-sm text-infra-slate focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition shadow-2xs placeholder:text-slate-400"
                />
                <p className="text-[10px] text-slate-400">
                  Press Enter to add tags
                </p>
              </div>

              {/* Form Buttons */}
              <div className="pt-4 flex items-center justify-end gap-3">
                <Link href={`/assessment/${resolvedParams.id}`}>
                  <button
                    type="button"
                    className="px-5 py-2.5 rounded-xl border border-infra-border bg-white text-xs sm:text-sm font-semibold text-infra-slate hover:bg-slate-50 transition shadow-2xs"
                  >
                    Cancel
                  </button>
                </Link>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-md shadow-blue-500/20 transition active:scale-[0.98] disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSubmitting ? "Saving..." : "Save Report"}</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* ================= RIGHT: Assessment Summary (5 Cols) ================= */}
        <motion.div variants={fadeInUpVariants} className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] space-y-5">
            <h3 className="text-base font-bold text-infra-slate">
              Assessment Summary
            </h3>

            {/* Thumbnail Image */}
            <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-900 border border-infra-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assessment.image || "/images/hero-road.jpg"}
                alt="Road thumbnail"
                className="w-full h-full object-cover"
              />
            </div>

            {/* 4 Summary Badges (2x2 Grid) */}
            <div className="grid grid-cols-2 gap-3">
              {/* Damage Detected */}
              <div className="p-3 rounded-xl bg-slate-50/75 border border-infra-border flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0 border border-sky-100">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] text-infra-muted block truncate">
                    Damage Detected
                  </span>
                  <span className="text-xs font-bold text-infra-slate">
                    6 Issues
                  </span>
                </div>
              </div>

              {/* Road Health Score */}
              <div className="p-3 rounded-xl bg-slate-50/75 border border-infra-border flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] text-infra-muted block truncate">
                    Road Health Score
                  </span>
                  <span className="text-xs font-bold text-infra-slate">
                    42 / 100
                  </span>
                </div>
              </div>

              {/* Severity Level */}
              <div className="p-3 rounded-xl bg-slate-50/75 border border-infra-border flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 border border-orange-100">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] text-infra-muted block truncate">
                    Severity Level
                  </span>
                  <span className="text-xs font-bold text-red-600">
                    High
                  </span>
                </div>
              </div>

              {/* Confidence Score */}
              <div className="p-3 rounded-xl bg-slate-50/75 border border-infra-border flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100">
                  <Target className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <span className="text-[10px] text-infra-muted block truncate">
                    Confidence Score
                  </span>
                  <span className="text-xs font-bold text-infra-slate">
                    94%
                  </span>
                </div>
              </div>
            </div>

            {/* Detected Damage Types List & Health Half Gauge */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-infra-border">
              {/* Damage Types */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-infra-slate mb-1">
                  Detected Damage Types
                </h4>
                <div className="space-y-1 text-xs">
                  {[
                    { name: "Pothole", count: 2 },
                    { name: "Crack", count: 3 },
                    { name: "Surface Wear", count: 1 },
                    { name: "Edge Break", count: 1 },
                    { name: "Patch Repair", count: 1 },
                  ].map((d) => (
                    <div key={d.name} className="flex items-center justify-between text-[11px]">
                      <span className="text-infra-slate font-medium">{d.name}</span>
                      <span className="font-bold text-slate-700 font-mono">{d.count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Road Health Interpretation Half Gauge */}
              <div className="flex flex-col items-center justify-center text-center">
                <h4 className="text-xs font-bold text-infra-slate mb-1 w-full text-left">
                  Road Health Interpretation
                </h4>
                <HalfGauge
                  score={42}
                  tier="Poor"
                  subtext="Frequent maintenance and repairs are recommended."
                />
              </div>
            </div>

            {/* Info Alert Box */}
            <div className="p-3.5 rounded-xl bg-blue-50/80 border border-blue-100 flex items-start gap-2.5 text-[11px] text-blue-900/80">
              <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <span>
                Once saved, this report will be available in the Report History and included in analytics dashboards.
              </span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
