"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Assessment, Report, HealthCategory, SeverityLevel, DamageType, BoundingBox } from "@/types";
import { INITIAL_REPORTS, SAMPLE_PRESETS } from "@/lib/mockData";
import { getHealthCategory, generateDamageSummary } from "@/lib/healthScore";

interface AssessmentContextType {
  reports: Report[];
  currentAssessment: Assessment | null;
  setCurrentAssessment: (assessment: Assessment | null) => void;
  saveReport: (reportData: {
    assessmentId: string;
    roadName: string;
    location: string;
    description: string;
    healthScore: number;
    healthCategory: HealthCategory;
    severity: SeverityLevel;
    damageCount: number;
    confidence: number;
    image: string;
    damages: BoundingBox[];
  }) => Promise<Report>;
  deleteReport: (id: string) => Promise<void>;
  updateReportStatus: (id: string, status: Report["status"]) => Promise<void>;
  getReportById: (id: string) => Report | undefined;
  getAssessmentById: (id: string) => Assessment | undefined;
  resetToDefaults: () => void;
  isLoaded: boolean;
}

const AssessmentContext = createContext<AssessmentContextType | undefined>(undefined);

const API_BASE = "http://localhost:8000/api";

export function AssessmentProvider({ children }: { children: React.ReactNode }) {
  const [reports, setReports] = useState<Report[]>([]);
  const [currentAssessment, setCurrentAssessmentState] = useState<Assessment | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize from Backend
  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await fetch(`${API_BASE}/reports`);
        if (response.ok) {
          const data = await response.json();
          // Map backend casing to frontend casing if needed
          const formattedReports = data.map((r: any) => ({
            id: r.id,
            assessmentId: r.assessment_id ? `asm-${r.assessment_id}` : r.id,
            roadName: r.road_name,
            location: r.location,
            description: r.description,
            healthScore: r.health_score,
            healthCategory: r.health_category,
            severity: r.severity,
            damageCount: r.damage_count,
            confidence: r.confidence,
            createdAt: r.created_at,
            image: r.image,
            damages: r.damages,
            status: r.status,
          }));
          setReports(formattedReports);
        }
      } catch (e) {
        console.warn("Failed to read from backend API, falling back to mock initial reports", e);
        setReports(INITIAL_REPORTS);
      } finally {
        setIsLoaded(true);
      }
    };
    
    fetchReports();
    
    const savedCurrent = localStorage.getItem("roadwatch_current_asm_v1");
    if (savedCurrent) {
      setCurrentAssessmentState(JSON.parse(savedCurrent));
    }
  }, []);

  const setCurrentAssessment = (assessment: Assessment | null) => {
    setCurrentAssessmentState(assessment);
    try {
      if (assessment) {
        localStorage.setItem("roadwatch_current_asm_v1", JSON.stringify(assessment));
      } else {
        localStorage.removeItem("roadwatch_current_asm_v1");
      }
    } catch (e) {
      console.warn("Failed to write current assessment", e);
    }
  };

  const saveReport = async (data: {
    assessmentId: string;
    roadName: string;
    location: string;
    description: string;
    healthScore: number;
    healthCategory: HealthCategory;
    severity: SeverityLevel;
    damageCount: number;
    confidence: number;
    image: string;
    damages: BoundingBox[];
  }): Promise<Report> => {
    const reportPayload = {
      id: `REP-2026-${String(Math.floor(100 + Math.random() * 900))}`,
      assessmentId: data.assessmentId,
      roadName: data.roadName || "Unnamed Road Segment",
      location: data.location || "Unspecified Sector",
      description: data.description || "No additional description provided.",
      healthScore: data.healthScore,
      healthCategory: data.healthCategory,
      severity: data.severity,
      damageCount: data.damageCount,
      confidence: data.confidence,
      image: data.image,
      damages: data.damages,
    };

    let newReport: Report;

    try {
      const response = await fetch(`${API_BASE}/reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reportPayload),
      });

      if (response.ok) {
        const r = await response.json();
        newReport = {
            id: r.id,
            assessmentId: r.assessment_id ? `asm-${r.assessment_id}` : r.id,
            roadName: r.road_name,
            location: r.location,
            description: r.description,
            healthScore: r.health_score,
            healthCategory: r.health_category,
            severity: r.severity,
            damageCount: r.damage_count,
            confidence: r.confidence,
            createdAt: r.created_at,
            image: r.image,
            damages: r.damages,
            status: r.status,
        };
      } else {
        throw new Error("Failed to save report to backend");
      }
    } catch (e) {
      console.warn("Backend failed, using local mock", e);
      newReport = {
        ...reportPayload,
        createdAt: new Date().toISOString(),
        status: "Pending Review",
      };
    }

    setReports([newReport, ...reports]);

    // Also mark current assessment as saved if matching
    if (currentAssessment && currentAssessment.id === data.assessmentId) {
      setCurrentAssessment({
        ...currentAssessment,
        isSaved: true,
        roadName: data.roadName,
        location: data.location,
        description: data.description,
      });
    }

    return newReport;
  };

  const deleteReport = async (id: string) => {
    try {
      await fetch(`${API_BASE}/reports/${id}`, { method: "DELETE" });
    } catch(e) {
      console.warn("Failed to delete from backend", e);
    }
    const updated = reports.filter((r) => r.id !== id);
    setReports(updated);
  };

  const updateReportStatus = async (id: string, status: Report["status"]) => {
    try {
      await fetch(`${API_BASE}/reports/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });
    } catch(e) {
      console.warn("Failed to update status in backend", e);
    }
    const updated = reports.map((r) => (r.id === id ? { ...r, status } : r));
    setReports(updated);
  };

  const getReportById = (id: string): Report | undefined => {
    return reports.find((r) => r.id === id || r.assessmentId === id);
  };

  const getAssessmentById = (id: string): Assessment | undefined => {
    if (currentAssessment && currentAssessment.id === id) {
      return {
        ...currentAssessment,
        damages: currentAssessment.damages || [],
        damageSummary: currentAssessment.damageSummary || generateDamageSummary(currentAssessment.damages || []),
      };
    }
    // Check if it exists in saved reports
    const matchedReport = reports.find((r) => r.assessmentId === id || r.id === id);
    if (matchedReport) {
      const damages = matchedReport.damages || [];
      return {
        id: matchedReport.assessmentId,
        image: matchedReport.image,
        createdAt: matchedReport.createdAt,
        healthScore: matchedReport.healthScore,
        healthCategory: matchedReport.healthCategory,
        severity: matchedReport.severity,
        confidence: matchedReport.confidence,
        damageCount: matchedReport.damageCount,
        damages,
        damageSummary: generateDamageSummary(damages),
        roadName: matchedReport.roadName,
        location: matchedReport.location,
        description: matchedReport.description,
        isSaved: true,
      };
    }
    // Check presets as fallback
    const preset = SAMPLE_PRESETS.find((p) => p.id === id);
    if (preset) {
      const damages = preset.simulatedDamages || [];
      return {
        id: preset.id,
        image: preset.imageUrl,
        createdAt: new Date().toISOString(),
        healthScore: preset.simulatedHealthScore,
        healthCategory: getHealthCategory(preset.simulatedHealthScore),
        severity: preset.simulatedSeverity,
        confidence: 93,
        damageCount: damages.length,
        damages,
        damageSummary: generateDamageSummary(damages),
        roadName: preset.suggestedRoadName,
        location: preset.suggestedLocation,
        description: preset.description,
        isSaved: false,
      };
    }
    return undefined;
  };

  const resetToDefaults = () => {
    setReports(INITIAL_REPORTS);
    setCurrentAssessment(null);
  };

  return (
    <AssessmentContext.Provider
      value={{
        reports,
        currentAssessment,
        setCurrentAssessment,
        saveReport,
        deleteReport,
        updateReportStatus,
        getReportById,
        getAssessmentById,
        resetToDefaults,
        isLoaded,
      }}
    >
      {children}
    </AssessmentContext.Provider>
  );
}

export function useAssessment() {
  const context = useContext(AssessmentContext);
  if (!context) {
    throw new Error("useAssessment must be used within an AssessmentProvider");
  }
  return context;
}
