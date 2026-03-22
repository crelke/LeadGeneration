"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface StepTimelineProps {
  value: string;
  onChange: (value: string) => void;
}

const TIMELINE_OPTIONS = [
  {
    value: "within-3-months",
    label: "Within 3 Months",
    description: "Ready to move forward soon",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
  {
    value: "3-6-months",
    label: "3 - 6 Months",
    description: "Actively looking and preparing",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
  },
  {
    value: "6-12-months",
    label: "6 - 12 Months",
    description: "Planning ahead for the near future",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    value: "exploring",
    label: "Just Exploring Options",
    description: "No immediate plans, researching possibilities",
    icon: (
      <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
      </svg>
    ),
  },
];

export function StepTimeline({ value, onChange }: StepTimelineProps) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-navy-800">
        When are you looking to purchase?
      </h2>
      <p className="mb-6 text-slate-600">
        Your timeline helps us prioritize the right programs and rates.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {TIMELINE_OPTIONS.map((option) => (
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
