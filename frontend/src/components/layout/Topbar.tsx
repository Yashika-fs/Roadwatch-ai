"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  Calendar,
  Bell,
  ChevronDown,
  User,
} from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

export function Topbar() {
  const pathname = usePathname();
  const { toggleSidebar, isCollapsed } = useSidebar();
  const [selectedDate, setSelectedDate] = useState("May 20, 2025");
  const [showDatePicker, setShowDatePicker] = useState(false);

  const getPageInfo = () => {
    if (pathname.includes("/dashboard")) {
      return {
        title: "Dashboard Overview",
        subtitle: "Monitor road health, damage assessments and overall infrastructure condition.",
      };
    }
    if (pathname.includes("/assess")) {
      return {
        title: "Road Assessment",
        subtitle: "Upload pavement images to run automated AI defect detection and scoring.",
      };
    }
    if (pathname.includes("/assessment") && pathname.includes("/save")) {
      return {
        title: "Save Assessment Report",
        subtitle: "Archive assessment details and notes into the municipal database.",
      };
    }
    if (pathname.includes("/assessment")) {
      return {
        title: "Assessment Results",
        subtitle: "Review detected road bounding boxes, damage counts, and condition indices.",
      };
    }
    if (pathname.includes("/reports")) {
      return {
        title: "Report History",
        subtitle: "Search, filter, and review historical road inspection reports.",
      };
    }
    if (pathname.includes("/analytics")) {
      return {
        title: "Analytics Dashboard",
        subtitle: "Comprehensive network performance trends and condition distributions.",
      };
    }
    if (pathname.includes("/settings")) {
      return {
        title: "System Settings",
        subtitle: "Configure platform preferences, detection thresholds, and data management.",
      };
    }
    return {
      title: "RoadWatch AI",
      subtitle: "Intelligent Road Infrastructure Assessment Platform",
    };
  };

  const info = getPageInfo();

  return (
    <header className="h-20 bg-white border-b border-infra-border px-8 flex items-center justify-between sticky top-0 z-30 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
      {/* Left: Hamburger + Page Title & Subtitle */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          aria-label="Toggle Sidebar"
          className="p-2 rounded-xl border border-infra-border hover:bg-slate-50 text-slate-700 hover:text-brand-accent transition shadow-2xs active:scale-95 flex items-center justify-center cursor-pointer"
        >
          <Menu className="w-5 h-5 text-infra-slate" />
        </button>
        <div>
          <h1 className="text-lg font-bold text-infra-slate leading-tight">
            {info.title}
          </h1>
          <p className="text-xs text-infra-muted leading-tight mt-0.5">
            {info.subtitle}
          </p>
        </div>
      </div>

      {/* Right: Date Picker Filter, Notification Bell, User Header Pill */}
      <div className="flex items-center gap-4">
        {/* Date Selector Pill */}
        <div className="relative">
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-infra-border bg-white text-xs font-semibold text-infra-slate hover:bg-slate-50 transition shadow-2xs"
          >
            <Calendar className="w-3.5 h-3.5 text-infra-muted" />
            <span>{selectedDate}</span>
            <ChevronDown className="w-3.5 h-3.5 text-infra-muted ml-0.5" />
          </button>

          {showDatePicker && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-infra-border rounded-xl shadow-xl p-2 z-50 text-xs">
              <div className="px-2 py-1 font-bold text-infra-muted text-[10px] uppercase">
                Filter Timeframe
              </div>
              {["May 20, 2025", "Last 7 Days", "Last 30 Days", "Last 6 Months", "Full Year 2025"].map((d) => (
                <button
                  key={d}
                  onClick={() => {
                    setSelectedDate(d);
                    setShowDatePicker(false);
                  }}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition ${
                    selectedDate === d
                      ? "bg-blue-50 text-brand-accent font-semibold"
                      : "text-infra-slate hover:bg-slate-100"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div className="relative cursor-pointer p-2 rounded-xl hover:bg-slate-100 transition text-slate-700">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center border-2 border-white">
            5
          </span>
        </div>

        {/* User Pill */}
        <div className="hidden sm:flex items-center gap-2.5 pl-2">
          <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-bold text-xs">
            <User className="w-4 h-4 text-slate-300" />
          </div>
          <div className="text-left">
            <div className="text-xs font-bold text-infra-slate leading-tight">
              Admin User
            </div>
            <div className="text-[10px] text-infra-muted leading-tight">
              Administrator
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
