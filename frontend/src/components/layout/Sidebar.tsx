"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CheckSquare,
  FileText,
  BarChart2,
  Settings,
  ChevronDown,
  User,
  ShieldCheck,
} from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    name: "Road Assessment",
    href: "/assess",
    icon: CheckSquare,
  },
  {
    name: "Report History",
    href: "/reports",
    icon: FileText,
  },
  {
    name: "Analytics Dashboard",
    href: "/analytics",
    icon: BarChart2,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { isCollapsed } = useSidebar();

  return (
    <aside
      style={{ backgroundColor: "#07192C" }}
      className={`fixed top-0 left-0 bottom-0 text-white flex flex-col justify-between z-40 select-none shadow-2xl border-r border-white/10 overflow-visible transition-all duration-300 ease-in-out ${
        isCollapsed ? "w-[72px]" : "w-[260px]"
      }`}
    >
      {/* City Road Graphic Overlay in Lower Half Background */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 opacity-15 pointer-events-none bg-cover bg-bottom mix-blend-screen overflow-hidden"
        style={{
          backgroundImage: `url('/images/hero-road.jpg')`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#07192C] via-[#07192C]/95 to-[#051424]/95 pointer-events-none" />

      {/* Top Menu Content */}
      <div className="relative z-10">
        {/* Brand Header */}
        <div
          className={`border-b border-white/10 flex items-center transition-all duration-300 ${
            isCollapsed ? "p-4 justify-center" : "p-6"
          }`}
        >
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:border-sky-400/50 transition shrink-0">
              {/* Custom SVG Shield with Road Vector */}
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

            {!isCollapsed && (
              <div className="overflow-hidden transition-opacity duration-200">
                <div className="font-extrabold text-sm sm:text-base tracking-wider text-white uppercase block leading-tight whitespace-nowrap">
                  RoadWatch AI
                </div>
                <span className="text-[10px] text-slate-400 block font-normal leading-tight whitespace-nowrap">
                  Infrastructure Assessment
                </span>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation Menu */}
        <nav
          className={`space-y-1.5 transition-all duration-300 ${
            isCollapsed ? "p-2.5" : "p-4"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.href === "/dashboard" && pathname === "/dashboard") ||
              (item.href === "/assess" &&
                (pathname === "/assess" || pathname.startsWith("/assessment"))) ||
              (item.href === "/reports" && pathname === "/reports") ||
              (item.href === "/analytics" && pathname === "/analytics") ||
              (item.href === "/settings" && pathname === "/settings");
            const Icon = item.icon;

            return (
              <div key={item.name} className="relative group">
                <Link
                  href={item.href}
                  className={`flex items-center rounded-xl text-sm font-medium transition-all duration-150 ${
                    isCollapsed
                      ? "justify-center p-3 w-11 h-11 mx-auto"
                      : "gap-3.5 px-3.5 py-3 w-full"
                  } ${
                    isActive
                      ? "bg-white/10 text-white font-semibold border border-white/15 shadow-sm"
                      : "text-slate-300 hover:text-white hover:bg-white/5 border border-transparent"
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 shrink-0 ${
                      isActive ? "text-sky-400" : "text-slate-400 group-hover:text-white"
                    }`}
                  />
                  {!isCollapsed && (
                    <span className="whitespace-nowrap overflow-hidden">
                      {item.name}
                    </span>
                  )}
                </Link>

                {/* Floating Tooltip when Collapsed */}
                {isCollapsed && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold rounded-lg shadow-2xl border border-slate-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 z-50">
                    {item.name}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section */}
      <div
        className={`border-t border-white/10 space-y-3 relative z-10 transition-all duration-300 ${
          isCollapsed ? "p-2.5" : "p-4"
        }`}
      >
        {/* Operational Status Pill */}
        {isCollapsed ? (
          <div className="w-11 h-11 mx-auto rounded-xl bg-white/5 border border-white/10 flex items-center justify-center relative group cursor-pointer">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold rounded-lg shadow-2xl border border-slate-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 z-50">
              System: Operational
            </div>
          </div>
        ) : (
          <div className="px-3 py-2 rounded-xl bg-white/5 border border-white/10 flex items-center gap-2 text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
            <div className="overflow-hidden">
              <span className="text-[11px] font-bold text-white block leading-tight">
                System Status
              </span>
              <span className="text-[10px] text-slate-400 block leading-tight whitespace-nowrap">
                All systems operational
              </span>
            </div>
          </div>
        )}

        {/* Admin User Profile */}
        {isCollapsed ? (
          <div className="w-11 h-11 mx-auto rounded-xl bg-white/5 border border-white/10 flex items-center justify-center relative group cursor-pointer hover:bg-white/10 transition">
            <User className="w-4 h-4 text-slate-300" />
            <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-3 py-1.5 bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold rounded-lg shadow-2xl border border-slate-700 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-150 z-50">
              Admin User (Administrator)
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition cursor-pointer">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-full bg-slate-700 text-slate-200 flex items-center justify-center font-bold text-xs border border-white/20 shrink-0">
                <User className="w-4 h-4 text-slate-300" />
              </div>
              <div className="overflow-hidden text-left min-w-0">
                <p className="text-xs font-bold text-white truncate leading-tight">
                  Admin User
                </p>
                <p className="text-[10px] text-slate-400 truncate leading-tight">
                  Administrator
                </p>
              </div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
          </div>
        )}
      </div>
    </aside>
  );
}
