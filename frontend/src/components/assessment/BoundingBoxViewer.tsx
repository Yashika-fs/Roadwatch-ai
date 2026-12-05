"use client";

import React, { useState } from "react";
import { BoundingBox, DamageType } from "@/types";
import { getDamageTypeConfig } from "@/lib/utils";
import { Eye, EyeOff, Layers, Sparkles } from "lucide-react";

interface BoundingBoxViewerProps {
  imageUrl: string;
  damages: BoundingBox[];
  roadName?: string;
}

export function BoundingBoxViewer({
  imageUrl,
  damages,
  roadName,
}: BoundingBoxViewerProps) {
  const [showBoxes, setShowBoxes] = useState(true);
  const [activeTypeFilter, setActiveTypeFilter] = useState<DamageType | "ALL">("ALL");
  const [hoveredBox, setHoveredBox] = useState<BoundingBox | null>(null);

  const availableTypes: DamageType[] = Array.from(
    new Set(damages.map((d) => d.type))
  ) as DamageType[];

  const visibleBoxes = damages.filter((box) => {
    if (!showBoxes) return false;
    if (activeTypeFilter === "ALL") return true;
    return box.type === activeTypeFilter;
  });

  return (
    <div className="flex flex-col gap-3">
      {/* Viewer Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-slate-50 border border-infra-border rounded-xl">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowBoxes(!showBoxes)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-infra-border text-infra-slate hover:bg-slate-100 transition"
          >
            {showBoxes ? (
              <>
                <Eye className="w-3.5 h-3.5 text-brand-primary" />
                <span>Boxes Visible</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5 text-infra-muted" />
                <span>Boxes Hidden</span>
              </>
            )}
          </button>

          <span className="text-xs text-infra-muted font-medium">
            Showing <strong className="text-infra-slate">{visibleBoxes.length}</strong> of{" "}
            {damages.length} detections
          </span>
        </div>

        {/* Damage Type Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            onClick={() => setActiveTypeFilter("ALL")}
            className={`px-2.5 py-1 text-xs rounded-md font-medium transition ${
              activeTypeFilter === "ALL"
                ? "bg-brand-primary text-white"
                : "bg-white text-infra-muted hover:text-infra-slate border border-infra-border"
            }`}
          >
            All ({damages.length})
          </button>
          {availableTypes.map((type) => {
            const count = damages.filter((d) => d.type === type).length;
            const config = getDamageTypeConfig(type);
            const isSelected = activeTypeFilter === type;
            return (
              <button
                key={type}
                onClick={() => setActiveTypeFilter(isSelected ? "ALL" : type)}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded-md font-medium border transition ${
                  isSelected
                    ? "bg-slate-800 text-white border-slate-800"
                    : "bg-white text-infra-slate border-infra-border hover:bg-slate-100"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: config.borderHex }}
                />
                <span>{type}</span>
                <span className="opacity-70 text-[11px]">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Image Container with Overlay */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] bg-slate-900 rounded-2xl overflow-hidden border border-infra-border shadow-inner">
        {/* The Base Road Photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageUrl}
          alt={roadName || "Road condition scan"}
          className="w-full h-full object-cover select-none"
        />

        {/* Bounding Box SVGs / Overlay Elements */}
        {showBoxes &&
          visibleBoxes.map((box) => {
            const config = getDamageTypeConfig(box.type);
            const isHovered = hoveredBox?.id === box.id;

            return (
              <div
                key={box.id}
                onMouseEnter={() => setHoveredBox(box)}
                onMouseLeave={() => setHoveredBox(null)}
                style={{
                  left: `${box.x}%`,
                  top: `${box.y}%`,
                  width: `${box.width}%`,
                  height: `${box.height}%`,
                  borderColor: config.borderHex,
                  backgroundColor: isHovered ? config.bgHex : "transparent",
                }}
                className={`absolute border-2 rounded-md cursor-pointer transition-all duration-150 ${
                  isHovered
                    ? "ring-2 ring-white ring-opacity-70 z-30 scale-[1.01]"
                    : "z-10 hover:z-20"
                }`}
              >
                {/* Tag pill on top left of bounding box */}
                <div
                  style={{ backgroundColor: config.borderHex }}
                  className="absolute -top-6 left-0 px-2 py-0.5 text-[11px] font-bold text-white rounded-t-md shadow-sm whitespace-nowrap flex items-center gap-1 pointer-events-none"
                >
                  <span>{box.type}</span>
                  <span className="opacity-90 text-[10px] font-mono">
                    {box.confidence}%
                  </span>
                </div>
              </div>
            );
          })}

        {/* Hovered Box Details Overlay */}
        {hoveredBox && (
          <div className="absolute bottom-3 left-3 right-3 bg-slate-900/90 backdrop-blur-md text-white p-3 rounded-xl border border-slate-700 shadow-xl flex items-center justify-between text-xs z-40 transition-all">
            <div className="flex items-center gap-3">
              <div
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: getDamageTypeConfig(hoveredBox.type).borderHex,
                }}
              />
              <div>
                <div className="font-bold text-sm text-slate-100 flex items-center gap-2">
                  <span>{hoveredBox.type}</span>
                  <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-700 font-mono text-slate-300">
                    Confidence: {hoveredBox.confidence}%
                  </span>
                  <span className="text-[11px] px-1.5 py-0.5 rounded bg-red-950/80 text-red-300 font-medium">
                    {hoveredBox.severity} Severity
                  </span>
                </div>
                {hoveredBox.notes && (
                  <p className="text-slate-300 text-[11px] mt-0.5">{hoveredBox.notes}</p>
                )}
              </div>
            </div>
            <div className="text-[11px] text-slate-400 font-mono hidden sm:block">
              Box: {hoveredBox.width}% × {hoveredBox.height}%
            </div>
          </div>
        )}
      </div>

      {/* Legend Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-infra-muted">
        <div className="flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-brand-primary" />
          <span>Interactive AI Overlay: Hover bounding boxes for inspection</span>
        </div>
        <div className="flex items-center gap-3">
          {(["Pothole", "Crack", "Surface Wear", "Edge Damage", "Patch Repair"] as DamageType[]).map(
            (type) => {
              const cfg = getDamageTypeConfig(type);
              return (
                <div key={type} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-sm"
                    style={{ backgroundColor: cfg.borderHex }}
                  />
                  <span>{type}</span>
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}
