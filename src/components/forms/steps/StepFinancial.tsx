"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Select } from "@/components/ui/Select";

interface StepFinancialProps {
  values: {
    approximateIncome: string;
    downPaymentSavings: string;
    hasExistingProperty: boolean;
  };
  onChange: (field: string, value: string | boolean) => void;
}

const INCOME_RANGES = [
  { value: "<100k", label: "Less than $100,000" },
  { value: "100k-200k", label: "$100,000 - $200,000" },
  { value: "200k-300k", label: "$200,000 - $300,000" },
  { value: "300k-500k", label: "$300,000 - $500,000" },
  { value: "500k+", label: "$500,000+" },
];

const SAVINGS_RANGES = [
  { value: "<25k", label: "Less than $25,000" },
  { value: "25k-50k", label: "$25,000 - $50,000" },
  { value: "50k-100k", label: "$50,000 - $100,000" },
  { value: "100k-250k", label: "$100,000 - $250,000" },
  { value: "250k+", label: "$250,000+" },
];

export function StepFinancial({ values, onChange }: StepFinancialProps) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-navy-800">
        Tell us about your financial situation
      </h2>
      <p className="mb-6 text-slate-600">
        Approximate ranges are fine - this helps us tailor our recommendations.
      </p>

      <div className="space-y-5">
        <Select
          id="quiz-income"
          label="Approximate Annual Income"
          options={INCOME_RANGES}
          value={values.approximateIncome}
          onChange={(e) => onChange("approximateIncome", e.target.value)}
          placeholder="Select your income range"
        />

        <Select
          id="quiz-savings"
          label="Savings for Down Payment"
          options={SAVINGS_RANGES}
          value={values.downPaymentSavings}
          onChange={(e) => onChange("downPaymentSavings", e.target.value)}
          placeholder="Select your savings range"
        />

        {/* Property ownership radio */}
        <fieldset>
          <legend className="mb-2 text-sm font-medium text-slate-700">
            Do you currently own a property?
          </legend>
          <div className="flex gap-4">
            {[
              { value: true, label: "Yes" },
              { value: false, label: "No" },
            ].map((option) => (
              <button
                key={String(option.value)}
                type="button"
                onClick={() => onChange("hasExistingProperty", option.value)}
                className={cn(
                  "flex-1 rounded-lg border-2 px-6 py-3 text-sm font-semibold transition-all",
                  values.hasExistingProperty === option.value
                    ? "border-accent-600 bg-accent-50 text-accent-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>
    </div>
  );
}
