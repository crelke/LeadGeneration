"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StepPropertyGoalProps {
  value: string;
  onChange: (value: string) => void;
}

const PROPERTY_GOALS = [
  {
    value: "first-home",
    label: "First Home Purchase",
    description: "Buying your first property",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    value: "upgrade",
    label: "Upgrade / Upsize",
    description: "Moving to a larger or better-located home",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
      </svg>
    ),
  },
  {
    value: "investment",
    label: "Investment Property",
    description: "Purchasing a rental or investment property",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
      </svg>
    ),
  },
  {
    value: "refinance",
    label: "Refinance Current Mortgage",
    description: "Refinancing to get a better rate or access equity",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
      </svg>
    ),
  },
];

export function StepPropertyGoal({ value, onChange }: StepPropertyGoalProps) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-navy-800">
        What&apos;s your property goal?
      </h2>
      <p className="mb-6 text-slate-600">
        Select the option that best describes what you&apos;re looking to do.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {PROPERTY_GOALS.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={cn(
              "flex flex-col items-start gap-3 rounded-xl border-2 p-5 text-left transition-all",
              value === option.value
                ? "border-accent-600 bg-accent-50 shadow-sm"
                : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm",
            )}
          >
            <div
              className={cn(
                "rounded-lg p-2",
                value === option.value
                  ? "bg-accent-100 text-accent-700"
                  : "bg-slate-100 text-slate-500",
              )}
            >
              {option.icon}
            </div>
            <div>
              <span className="block text-sm font-semibold text-navy-800">
                {option.label}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                {option.description}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
