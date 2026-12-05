"use client";

import React from "react";
import Link from "next/link";
import {
  Shield,
  Scan,
  FileText,
  ClipboardList,
  BarChart2,
  Building2,
  HardHat,
  Building,
  Users,
  ArrowRight,
  Gauge,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  VIEWPORT_CONFIG,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-infra-slate flex flex-col justify-between selection:bg-sky-500 selection:text-white">
      {/* Transparent Floating Navbar */}
      <header className="absolute top-0 left-0 right-0 z-50 bg-transparent text-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 h-24 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:border-sky-400/50 transition backdrop-blur-xs">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5 text-sky-400"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 18l3-8 3 8" strokeWidth="1.8" />
                <path d="M12 10v4" strokeDasharray="1 2" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <span className="text-base sm:text-lg font-extrabold tracking-wider text-white uppercase block leading-tight drop-shadow-sm">
                RoadWatch AI
              </span>
              <span className="text-[11px] text-slate-300 block font-normal leading-tight drop-shadow-sm">
                Road Infrastructure Assessment Platform
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-slate-300">
            <a
              href="#capabilities"
              className="relative py-2 text-white font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-sky-400 drop-shadow-sm"
            >
              Capabilities
            </a>
            <a
              href="#workflow"
              className="py-2 hover:text-white transition-colors drop-shadow-sm"
            >
              Workflow
            </a>
            <a
              href="#designed-for"
              className="py-2 hover:text-white transition-colors drop-shadow-sm"
            >
              Benefits
            </a>
          </nav>

          {/* Top CTA */}
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-900/30 transition active:scale-[0.98]">
                <span>Launch Platform</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-[620px] lg:min-h-[700px] flex items-center bg-[#07192C] overflow-hidden pt-28 lg:pt-32 pb-16">
        {/* Background Road Image with City Skyline */}
        <div
          className="absolute inset-0 bg-cover bg-right lg:bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/hero-road.jpg')`,
          }}
        />

        {/* Left Dark Navy Gradient Overlay matching mockup */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07192C] via-[#07192C]/90 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07192C]/70 via-transparent to-transparent" />

        {/* Hero Content */}
        <div className="relative z-10 max-w-[1400px] w-full mx-auto px-6 sm:px-10 py-10 lg:py-16">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUpVariants}
            className="max-w-2xl text-white space-y-6"
          >
            <h1 className="text-3xl sm:text-4xl lg:text-[50px] font-black tracking-tight text-white leading-[1.15]">
              Intelligent{" "}
              <span className="text-[#38BDF8]">Road Assessment.</span>
              <br />
              Better Infrastructure.
              <br />
              Stronger Communities.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-xl">
              AI-powered platform to detect road damage, evaluate severity, calculate
              road health score and generate actionable insights.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link href="/assess">
                <button className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-sm font-bold shadow-lg shadow-blue-600/30 transition active:scale-[0.98]">
                  <Sparkles className="w-4 h-4 text-sky-200" />
                  <span>Start Road Assessment</span>
                </button>
              </Link>

              <Link href="/dashboard">
                <button className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#0B2540]/80 hover:bg-[#0E3052] border border-slate-600 text-white text-sm font-semibold backdrop-blur-sm transition active:scale-[0.98]">
                  <Gauge className="w-4 h-4 text-slate-300" />
                  <span>View Dashboard</span>
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1400px] w-full mx-auto px-6 sm:px-10 -mt-10 lg:-mt-12 relative z-20 space-y-12 pb-16">
        {/* Capability Cards Floating Bar */}
        <section id="capabilities">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeInUpVariants}
            className="bg-white rounded-2xl sm:rounded-[22px] border border-infra-border shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {/* Item 1: AI Damage Detection */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0A2540] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <Scan className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1">
                    AI Damage Detection
                  </h3>
                  <p className="text-xs text-infra-muted leading-relaxed">
                    Detect potholes, cracks, patches and other road damages using advanced computer vision.
                  </p>
                </div>
              </div>

              {/* Item 2: Road Health Scoring */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0A2540] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <FileText className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1">
                    Road Health Scoring
                  </h3>
                  <p className="text-xs text-infra-muted leading-relaxed">
                    Get an overall road health score (0–100) to understand the true condition of the road.
                  </p>
                </div>
              </div>

              {/* Item 3: Smart Reporting */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0A2540] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <ClipboardList className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1">
                    Smart Reporting
                  </h3>
                  <p className="text-xs text-infra-muted leading-relaxed">
                    Save detailed assessment reports with severity, damage summary and health score.
                  </p>
                </div>
              </div>

              {/* Item 4: Analytics Dashboard */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#0A2540] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <BarChart2 className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1">
                    Analytics Dashboard
                  </h3>
                  <p className="text-xs text-infra-muted leading-relaxed">
                    Track road health trends, damage distribution and performance with powerful analytics.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* How RoadWatch AI Works Section */}
        <section id="workflow">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeInUpVariants}
            className="bg-[#071D33] rounded-2xl sm:rounded-[22px] p-8 sm:p-10 text-white shadow-xl"
          >
            <h2 className="text-center text-lg sm:text-xl font-bold text-white mb-8 sm:mb-10">
              How RoadWatch AI Works
            </h2>

            <div className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-3">
              {/* Step 1 */}
              <div className="flex items-center gap-3.5 flex-1 text-left">
                <div className="w-11 h-11 rounded-full border-2 border-sky-400/80 text-sky-300 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                  01
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Upload Road Image
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-tight mt-1">
                    Upload clear images of the road surface for assessment.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <span className="hidden lg:block text-slate-500 font-bold px-1 text-lg">
                →
              </span>

              {/* Step 2 */}
              <div className="flex items-center gap-3.5 flex-1 text-left">
                <div className="w-11 h-11 rounded-full border-2 border-sky-400/80 text-sky-300 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                  02
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    AI Damage Detection
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-tight mt-1">
                    AI detects damages and highlights them with bounding boxes.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <span className="hidden lg:block text-slate-500 font-bold px-1 text-lg">
                →
              </span>

              {/* Step 3 */}
              <div className="flex items-center gap-3.5 flex-1 text-left">
                <div className="w-11 h-11 rounded-full border-2 border-sky-400/80 text-sky-300 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                  03
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Severity & Health Score
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-tight mt-1">
                    System predicts severity level and calculates road health score.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <span className="hidden lg:block text-slate-500 font-bold px-1 text-lg">
                →
              </span>

              {/* Step 4 */}
              <div className="flex items-center gap-3.5 flex-1 text-left">
                <div className="w-11 h-11 rounded-full border-2 border-sky-400/80 text-sky-300 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                  04
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Save Report
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-tight mt-1">
                    Review results and save the assessment report securely.
                  </p>
                </div>
              </div>

              {/* Arrow */}
              <span className="hidden lg:block text-slate-500 font-bold px-1 text-lg">
                →
              </span>

              {/* Step 5 */}
              <div className="flex items-center gap-3.5 flex-1 text-left">
                <div className="w-11 h-11 rounded-full border-2 border-sky-400/80 text-sky-300 flex items-center justify-center font-bold text-xs shrink-0 font-mono">
                  05
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                    Dashboard & Analytics
                  </h4>
                  <p className="text-[11px] text-slate-300 leading-tight mt-1">
                    Access reports, history and insights on the dashboard.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Designed For Section */}
        <section id="designed-for" className="space-y-6">
          <h2 className="text-center text-lg sm:text-xl font-bold text-[#0F172A]">
            Designed For
          </h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={staggerContainerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {/* Card 1: Municipal Authorities */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white p-6 rounded-2xl border border-infra-border shadow-sm flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 border border-blue-100">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] mb-1">
                  Municipal Authorities
                </h4>
                <p className="text-xs text-infra-muted leading-relaxed">
                  Monitor and maintain road infrastructure efficiently with data-driven insights.
                </p>
              </div>
            </motion.div>

            {/* Card 2: Road Maintenance Teams */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white p-6 rounded-2xl border border-infra-border shadow-sm flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 border border-blue-100">
                <HardHat className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] mb-1">
                  Road Maintenance Teams
                </h4>
                <p className="text-xs text-infra-muted leading-relaxed">
                  Identify critical areas and plan maintenance activities effectively.
                </p>
              </div>
            </motion.div>

            {/* Card 3: Smart City Initiatives */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white p-6 rounded-2xl border border-infra-border shadow-sm flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 border border-blue-100">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] mb-1">
                  Smart City Initiatives
                </h4>
                <p className="text-xs text-infra-muted leading-relaxed">
                  Improve urban infrastructure quality and citizen safety with intelligent monitoring.
                </p>
              </div>
            </motion.div>

            {/* Card 4: Infrastructure Planners */}
            <motion.div
              variants={fadeInUpVariants}
              className="bg-white p-6 rounded-2xl border border-infra-border shadow-sm flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center shrink-0 border border-blue-100">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0F172A] mb-1">
                  Infrastructure Planners
                </h4>
                <p className="text-xs text-infra-muted leading-relaxed">
                  Make better decisions using accurate road health data and analytics.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* Bottom CTA Banner */}
        <section>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            variants={fadeInUpVariants}
            className="bg-[#071D33] rounded-2xl sm:rounded-[22px] p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6"
          >
            <div className="flex items-center gap-4 text-left">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-sky-400 shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-tight">
                  Ready to Improve Road Infrastructure?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Launch RoadWatch AI and start assessing roads with intelligence.
                </p>
              </div>
            </div>

            <Link href="/dashboard" className="shrink-0 w-full sm:w-auto">
              <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-sm font-bold shadow-md transition active:scale-[0.98]">
                <span>Launch Platform</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </Link>
          </motion.div>
        </section>
      </main>

      {/* Clean Bottom Footer */}
      <footer className="bg-[#07192C] text-slate-400 py-8 border-t border-white/10 text-xs text-center">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white">RoadWatch AI</span>
            <span>—</span>
            <span>Intelligent Road Infrastructure Assessment Platform</span>
          </div>
          <div className="text-slate-400">
            © {new Date().getFullYear()} RoadWatch AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
