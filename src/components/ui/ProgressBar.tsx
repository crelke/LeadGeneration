"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
}

export function ProgressBar({
  currentStep,
  totalSteps,
  labels,
}: ProgressBarProps) {
  return (
    <div className="w-full" role="progressbar" aria-valuenow={currentStep} aria-valuemin={1} aria-valuemax={totalSteps}>
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }, (_, i) => {
          const step = i + 1;
          const isCompleted = step < currentStep;
          const isActive = step === currentStep;

          return (
            <React.Fragment key={step}>
              {/* Step indicator */}
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold transition-colors duration-300",
                    isCompleted && "bg-emerald-500 text-white",
                    isActive && "bg-accent-600 text-white",
                    !isCompleted && !isActive && "bg-slate-200 text-slate-500",
                  )}
                >
                  {isCompleted ? (
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  ) : (
                    step
                  )}
                </div>
                {labels && labels[i] && (
                  <span
                    className={cn(
                      "text-xs font-medium whitespace-nowrap",
                      isCompleted && "text-emerald-600",
                      isActive && "text-accent-600",
                      !isCompleted && !isActive && "text-slate-400",
                    )}
                  >
                    {labels[i]}
                  </span>
                )}
              </div>

              {/* Connecting line */}
              {step < totalSteps && (
                <div className="mx-2 h-0.5 flex-1 rounded-full bg-slate-200">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      step < currentStep
                        ? "w-full bg-emerald-500"
                        : "w-0 bg-accent-600",
                    )}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
