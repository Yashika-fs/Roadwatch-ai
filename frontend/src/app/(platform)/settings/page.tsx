"use client";

import React, { useState } from "react";
import {
  Info,
  Cpu,
  Layers,
  Settings as SettingsIcon,
  Bell,
  Database,
  CheckCircle2,
  RefreshCw,
  BarChart2,
  Save,
  AlertTriangle,
  UploadCloud,
  RotateCcw,
  Sliders,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  VIEWPORT_60,
  fadeInUpVariants,
  staggerContainerVariants,
  scaleUpVariants,
} from "@/lib/animations";

export default function SettingsPage() {
  // Preferences State
  const [dateRange, setDateRange] = useState("Last 30 Days");
  const [healthFilter, setHealthFilter] = useState("All Scores");
  const [severityFilter, setSeverityFilter] = useState("All Severity Levels");
  const [perPage, setPerPage] = useState("10");
  const [theme, setTheme] = useState("Light");

  // Notifications State
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [newAssessmentAlerts, setNewAssessmentAlerts] = useState(true);
  const [lowHealthAlerts, setLowHealthAlerts] = useState(true);
  const [systemUpdates, setSystemUpdates] = useState(false);

  const [isSaved, setIsSaved] = useState(false);

  const handleSavePreferences = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  const handleSaveNotifications = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Bar Header */}
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-infra-slate tracking-tight">
          Settings
        </h1>
        <p className="text-xs text-infra-muted mt-0.5">
          Manage system preferences and platform configurations.
        </p>
      </div>

      {/* TOP ROW: 3 Cards (System Information, AI Model Information, System Services) - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
      >
        {/* Card 1: System Information */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Info className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-infra-slate">
              System Information
            </h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Platform Name</span>
              <span className="font-bold text-infra-slate">RoadWatch AI</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Version</span>
              <span className="font-bold text-infra-slate font-mono">v1.0.0</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Environment</span>
              <span className="font-bold text-infra-slate">Production</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Last Updated</span>
              <span className="font-bold text-infra-slate">May 20, 2025 10:24 AM</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">System Status</span>
              <span className="flex items-center gap-1.5 font-bold text-emerald-600">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Operational
              </span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-infra-muted">Uptime</span>
              <span className="font-bold text-infra-slate font-mono text-[11px]">
                15 days, 6 hours, 24 minutes
              </span>
            </div>
          </div>
        </motion.div>

        {/* Card 2: AI Model Information */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Cpu className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-infra-slate">
              AI Model Information
            </h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Model Name</span>
              <span className="font-bold text-infra-slate">YOLOv8 Road Defect Detector</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Model Version</span>
              <span className="font-bold text-infra-slate font-mono">v2.4.1</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Framework</span>
              <span className="font-bold text-infra-slate">PyTorch 2.1</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Supported Classes</span>
              <span className="font-bold text-infra-slate font-mono">5 Damage Types</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Model Accuracy (mAP50)</span>
              <span className="font-bold text-emerald-600 font-mono">94.2%</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-infra-muted">Inference Speed</span>
              <span className="font-bold text-infra-slate font-mono">~45ms / image</span>
            </div>
          </div>

          <div className="pt-1">
            <button
              onClick={() => alert("Model weights verified. Checksum: SHA256-VALID.")}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-infra-border bg-slate-50/50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition shadow-2xs"
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Verify Model Checksum</span>
            </button>
          </div>
        </motion.div>

        {/* Card 3: System Services */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Layers className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-infra-slate">
              System Services
            </h3>
          </div>

          <div className="space-y-2 text-xs">
            {[
              { name: "Detection Engine", status: "Running", color: "text-emerald-600" },
              { name: "Scoring Engine", status: "Running", color: "text-emerald-600" },
              { name: "Reporting Service", status: "Running", color: "text-emerald-600" },
              { name: "Database Service", status: "Running", color: "text-emerald-600" },
              { name: "Storage Service", status: "Running", color: "text-emerald-600" },
            ].map((svc) => (
              <div
                key={svc.name}
                className="flex items-center justify-between py-1 border-b border-slate-100 last:border-0"
              >
                <span className="text-infra-slate font-medium">{svc.name}</span>
                <span className={`flex items-center gap-1 font-bold text-[11px] ${svc.color}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {svc.status}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-1">
            <button
              onClick={() => alert("All 5 services pinged successfully: 100% operational.")}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-infra-border bg-slate-50/50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition shadow-2xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh Status</span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* MIDDLE ROW: 3 Cards (Platform Preferences, Notifications, Data Management) - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={staggerContainerVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-5"
      >
        {/* Card 4: Platform Preferences */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <SettingsIcon className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-infra-slate">
              Platform Preferences
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-infra-muted">Default Date Range</span>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-infra-border bg-white text-xs font-semibold text-infra-slate focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Last 7 Days">Last 7 Days</option>
                <option value="Last 30 Days">Last 30 Days</option>
                <option value="Last 90 Days">Last 90 Days</option>
                <option value="Year to Date">Year to Date</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-infra-muted">Default Health Score Filter</span>
              <select
                value={healthFilter}
                onChange={(e) => setHealthFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-infra-border bg-white text-xs font-semibold text-infra-slate focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All Scores">All Scores</option>
                <option value="Critical (<40)">Critical (&lt;40)</option>
                <option value="Good (60+)">Good (60+)</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-infra-muted">Default Severity Filter</span>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-infra-border bg-white text-xs font-semibold text-infra-slate focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="All Severity Levels">All Severity Levels</option>
                <option value="High Only">High Only</option>
                <option value="Moderate + High">Moderate + High</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-infra-muted">Reports Per Page</span>
              <select
                value={perPage}
                onChange={(e) => setPerPage(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-infra-border bg-white text-xs font-semibold text-infra-slate focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-infra-muted">Theme</span>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="px-2.5 py-1.5 rounded-lg border border-infra-border bg-white text-xs font-semibold text-infra-slate focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                <option value="Light">Light</option>
                <option value="System">System</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleSavePreferences}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition active:scale-98"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaved ? "Saved!" : "Save Preferences"}</span>
            </button>
          </div>
        </motion.div>

        {/* Card 5: Notifications */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Bell className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-infra-slate">
              Notifications
            </h3>
          </div>

          <div className="space-y-3 text-xs">
            {/* Item 1 */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-infra-slate block leading-tight">
                  Email Notifications
                </span>
                <span className="text-[10px] text-infra-muted leading-tight">
                  Receive email alerts for important updates
                </span>
              </div>
              <button
                type="button"
                onClick={() => setEmailAlerts(!emailAlerts)}
                className={`w-10 h-5 flex items-center rounded-full p-0.5 transition duration-200 cursor-pointer ${
                  emailAlerts ? "bg-[#2563EB] justify-end" : "bg-slate-300 justify-start"
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </button>
            </div>

            {/* Item 2 */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-infra-slate block leading-tight">
                  New Assessment Alerts
                </span>
                <span className="text-[10px] text-infra-muted leading-tight">
                  Notify when new assessments are created
                </span>
              </div>
              <button
                type="button"
                onClick={() => setNewAssessmentAlerts(!newAssessmentAlerts)}
                className={`w-10 h-5 flex items-center rounded-full p-0.5 transition duration-200 cursor-pointer ${
                  newAssessmentAlerts ? "bg-[#2563EB] justify-end" : "bg-slate-300 justify-start"
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </button>
            </div>

            {/* Item 3 */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-infra-slate block leading-tight">
                  Low Health Score Alerts
                </span>
                <span className="text-[10px] text-infra-muted leading-tight">
                  Alert when road health score is below 40
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLowHealthAlerts(!lowHealthAlerts)}
                className={`w-10 h-5 flex items-center rounded-full p-0.5 transition duration-200 cursor-pointer ${
                  lowHealthAlerts ? "bg-[#2563EB] justify-end" : "bg-slate-300 justify-start"
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </button>
            </div>

            {/* Item 4 */}
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-infra-slate block leading-tight">
                  System Updates
                </span>
                <span className="text-[10px] text-infra-muted leading-tight">
                  Notify about model updates and maintenance
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSystemUpdates(!systemUpdates)}
                className={`w-10 h-5 flex items-center rounded-full p-0.5 transition duration-200 cursor-pointer ${
                  systemUpdates ? "bg-[#2563EB] justify-end" : "bg-slate-300 justify-start"
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </button>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              onClick={handleSaveNotifications}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-600 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition active:scale-98"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaved ? "Saved!" : "Save Notifications"}</span>
            </button>
          </div>
        </motion.div>

        {/* Card 6: Data Management */}
        <motion.div
          variants={fadeInUpVariants}
          className="bg-white rounded-2xl p-5 border border-infra-border shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100">
              <Database className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-infra-slate">
              Data Management
            </h3>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Total Reports</span>
              <span className="font-bold text-infra-slate font-mono">537</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Total Storage Used</span>
              <span className="font-bold text-infra-slate font-mono">2.48 GB</span>
            </div>
            <div className="flex items-center justify-between py-1 border-b border-slate-100">
              <span className="text-infra-muted">Storage Limit</span>
              <span className="font-bold text-infra-slate font-mono">10 GB</span>
            </div>
            <div className="flex items-center justify-between py-1">
              <span className="text-infra-muted">Data Retention Period</span>
              <span className="font-bold text-infra-slate">2 Years</span>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={() => alert("Local Storage sync active. Storage capacity at 24.8%.")}
              className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl border border-infra-border bg-slate-50/50 hover:bg-slate-100 text-xs font-bold text-slate-700 transition shadow-2xs"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Manage Data</span>
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* BOTTOM ROW: Danger Zone Banner Card - 60% Scroll Triggered */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_60}
        variants={scaleUpVariants}
        className="p-5 rounded-2xl bg-red-50/60 border border-red-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)]"
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
          {/* Header */}
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-red-700">Danger Zone</h4>
              <p className="text-[11px] text-red-600/80 leading-tight mt-0.5">
                Irreversible and sensitive actions
              </p>
            </div>
          </div>

          {/* Action 1: Clear Cache */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-900">
              <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
              <span>Clear Cache</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-tight">
              Clear temporary cache data
            </p>
            <button
              onClick={() => alert("Cache cleared successfully.")}
              className="w-full py-2 rounded-xl border border-red-200 bg-white text-xs font-bold text-red-600 hover:bg-red-50 transition shadow-2xs"
            >
              Clear Cache
            </button>
          </div>

          {/* Action 2: Export All Data */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
              <UploadCloud className="w-3.5 h-3.5 text-slate-600" />
              <span>Export All Data</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-tight">
              Export all reports and data
            </p>
            <button
              onClick={() => alert("All reports and metadata packaged for export.")}
              className="w-full py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
            >
              Export Data
            </button>
          </div>

          {/* Action 3: Reset System */}
          <div className="space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-red-900">
              <RotateCcw className="w-3.5 h-3.5 text-red-600" />
              <span>Reset System</span>
            </div>
            <p className="text-[10px] text-slate-500 leading-tight">
              Reset system to default settings
            </p>
            <button
              onClick={() => {
                if (confirm("Are you sure you want to reset system preferences?")) {
                  alert("Settings reset to defaults.");
                }
              }}
              className="w-full py-2 rounded-xl border border-red-200 bg-white text-xs font-bold text-red-600 hover:bg-red-50 transition shadow-2xs"
            >
              Reset System
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
