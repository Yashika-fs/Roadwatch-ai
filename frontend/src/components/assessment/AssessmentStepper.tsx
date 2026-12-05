"use client";

import React from "react";
import { Check } from "lucide-react";

interface AssessmentStepperProps {
  currentStep: 1 | 2 | 3 | 4;
}

export function AssessmentStepper({ currentStep }: AssessmentStepperProps) {
  const steps = [
    { number: 1, label: "Upload Image" },
    { number: 2, label: "AI Assessment" },
    { number: 3, label: "View Results" },
    { number: 4, label: "Save Report" },
  ];

  // For Screen 1 and 2, show 3 steps; if step 4 is reached, show 4 steps
  const displaySteps = currentStep === 4 ? steps : steps.slice(0, 3);

  return (
    <div className="flex items-center gap-2 sm:gap-3 py-1">
      {displaySteps.map((step, idx) => {
        const isCompleted = step.number < currentStep;
        const isCurrent = step.number === currentStep;

        return (
          <React.Fragment key={step.number}>
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                  isCompleted
                    ? "bg-[#123B5D] text-white"
                    : isCurrent
                    ? "bg-[#2563EB] text-white shadow-sm ring-2 ring-blue-200"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {isCompleted ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step.number}
              </div>
              <span
                className={`text-xs font-semibold whitespace-nowrap ${
                  isCurrent
                    ? "text-[#0F172A]"
                    : isCompleted
                    ? "text-slate-600"
                    : "text-slate-400"
                }`}
              >
                {step.label}
              </span>
            </div>

            {idx < displaySteps.length - 1 && (
              <div
                className={`w-6 sm:w-10 h-0.5 rounded-full ${
                  step.number < currentStep ? "bg-[#123B5D]" : "bg-slate-200"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
