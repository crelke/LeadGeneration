"use client";

import React from "react";
import type { CalculatorResult } from "@/types/calculator";
import { formatCurrency } from "@/lib/utils";
import { CALCULATOR_DISCLAIMER } from "@/content/disclaimers";
import { Card } from "@/components/ui/Card";

interface ResultsDisplayProps {
  result: CalculatorResult;
  isUnlocked: boolean;
}

export function ResultsDisplay({ result, isUnlocked }: ResultsDisplayProps) {
  return (
    <div className="relative">
      {/* Blur overlay when locked */}
      {!isUnlocked && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-xl bg-white/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-3 text-center">
            <svg
              className="h-10 w-10 text-accent-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
              />
            </svg>
            <p className="text-lg font-semibold text-navy-800">
              Enter your email to see your personalized results
            </p>
          </div>
        </div>
      )}

      {/* Results content */}
      <div
        className={!isUnlocked ? "pointer-events-none select-none blur-[8px]" : ""}
      >
        {/* Primary result */}
        <Card hover={false} className="mb-6 text-center">
          <p className="mb-1 text-sm font-medium uppercase tracking-wider text-slate-500">
            Estimated Approval Amount
          </p>
          <p className="text-4xl font-bold text-accent-600 sm:text-5xl">
            {formatCurrency(result.estimatedApproval)}
          </p>
          <div className="mt-4 flex items-center justify-center gap-8 text-sm text-slate-600">
            <div>
              <span className="block text-xs uppercase tracking-wider text-slate-400">
                Monthly Payment
              </span>
              <span className="text-lg font-semibold text-navy-800">
                {formatCurrency(result.monthlyPayment)}
              </span>
            </div>
            <div className="h-10 w-px bg-slate-200" />
            <div>
              <span className="block text-xs uppercase tracking-wider text-slate-400">
                Projected Income
              </span>
              <span className="text-lg font-semibold text-navy-800">
                {formatCurrency(result.projectedIncome)}
              </span>
            </div>
          </div>
        </Card>

        {/* Qualification notes */}
        <div className="mb-6">
          <h3 className="mb-3 text-base font-semibold text-navy-800">
            How You Qualify
          </h3>
          <ul className="space-y-2">
            {result.qualificationNotes.map((note, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {note}
              </li>
            ))}
          </ul>
        </div>

        {/* Recommended programs */}
        <div className="mb-6">
          <h3 className="mb-3 text-base font-semibold text-navy-800">
            Recommended Programs
          </h3>
          <div className="space-y-3">
            {result.recommendedPrograms.map((program, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-accent-100 bg-accent-50/50 px-4 py-3 text-sm text-slate-700"
              >
                {program}
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs leading-relaxed text-slate-400">
          {CALCULATOR_DISCLAIMER}
        </p>
      </div>
    </div>
  );
}
