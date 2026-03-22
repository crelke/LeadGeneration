"use client";

import React, { useState } from "react";
import type { CalculatorInput, CalculatorResult } from "@/types/calculator";
import { medicalSpecialties } from "@/content/specialties";
import { calculateBorrowingPower } from "@/lib/calculator";
import type { CalculatorLeadFormData } from "@/lib/form-validation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Card } from "@/components/ui/Card";
import { ResultsDisplay } from "./ResultsDisplay";
import { EmailGateModal } from "./EmailGateModal";

type Phase = "input" | "results";
type CareerStage = CalculatorInput["careerStage"];

const CAREER_STAGES: { value: CareerStage; label: string; description: string }[] = [
  {
    value: "resident",
    label: "Resident / Fellow",
    description: "Currently in residency or fellowship training",
  },
  {
    value: "new-to-practice",
    label: "New to Practice",
    description: "Less than 3 years since completing training",
  },
  {
    value: "established",
    label: "Established Physician",
    description: "3+ years in practice",
  },
];

const specialtyOptions = medicalSpecialties.map((s) => ({
  value: s.value,
  label: s.label,
}));

const residencyYearOptions = [1, 2, 3, 4, 5, 6, 7].map((y) => ({
  value: String(y),
  label: `Year ${y}`,
}));

export function BorrowingCalculator() {
  // Input state
  const [specialty, setSpecialty] = useState("");
  const [careerStage, setCareerStage] = useState<CareerStage | "">("");
  const [residencyYear, setResidencyYear] = useState("");
  const [currentIncome, setCurrentIncome] = useState("");
  const [studentDebt, setStudentDebt] = useState("");
  const [otherDebts, setOtherDebts] = useState("");
  const [downPaymentSavings, setDownPaymentSavings] = useState("");
  const [propertyPrice, setPropertyPrice] = useState("");

  // Phase and result state
  const [phase, setPhase] = useState<Phase>("input");
  const [result, setResult] = useState<CalculatorResult | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [showEmailGate, setShowEmailGate] = useState(false);

  const handleCalculate = () => {
    if (!specialty || !careerStage) return;

    const input: CalculatorInput = {
      specialty,
      careerStage: careerStage as CareerStage,
      residencyYear: residencyYear ? Number(residencyYear) : undefined,
      currentIncome: Number(currentIncome) || 0,
      studentDebt: Number(studentDebt) || 0,
      otherDebts: Number(otherDebts) || 0,
      downPaymentSavings: Number(downPaymentSavings) || 0,
      propertyPrice: Number(propertyPrice) || 0,
    };

    const calculatedResult = calculateBorrowingPower(input);
    setResult(calculatedResult);
    setPhase("results");
    setShowEmailGate(true);
  };

  const handleEmailSubmit = async (data: CalculatorLeadFormData) => {
    try {
      await fetch("/api/calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          specialty,
          careerStage,
          calculatedApproval: result?.estimatedApproval ?? 0,
          source: "calculator",
        }),
      });
    } catch {
      // Lead capture failure should not block the user from seeing results.
    }

    setIsUnlocked(true);
    setShowEmailGate(false);
  };

  const handleStartOver = () => {
    setPhase("input");
    setResult(null);
    setIsUnlocked(false);
    setShowEmailGate(false);
    setSpecialty("");
    setCareerStage("");
    setResidencyYear("");
    setCurrentIncome("");
    setStudentDebt("");
    setOtherDebts("");
    setDownPaymentSavings("");
    setPropertyPrice("");
  };

  // ---- Input Phase -------------------------------------------------------
  if (phase === "input") {
    return (
      <div className="mx-auto max-w-2xl">
        <div className="space-y-6">
          {/* Specialty */}
          <Select
            id="calc-specialty"
            label="Medical Specialty"
            options={specialtyOptions}
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            placeholder="Select your specialty"
          />

          {/* Career stage radio cards */}
          <fieldset>
            <legend className="mb-2 text-sm font-medium text-slate-700">
              Career Stage
            </legend>
            <div className="grid gap-3 sm:grid-cols-3">
              {CAREER_STAGES.map((stage) => (
                <button
                  key={stage.value}
                  type="button"
                  onClick={() => setCareerStage(stage.value)}
                  className={cn(
                    "rounded-lg border-2 p-4 text-left transition-colors",
                    careerStage === stage.value
                      ? "border-accent-600 bg-accent-50"
                      : "border-slate-200 bg-white hover:border-slate-300",
                  )}
                >
                  <span className="block text-sm font-semibold text-navy-800">
                    {stage.label}
                  </span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {stage.description}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>

          {/* Residency year (conditional) */}
          {careerStage === "resident" && (
            <Select
              id="calc-residencyYear"
              label="Current Residency Year"
              options={residencyYearOptions}
              value={residencyYear}
              onChange={(e) => setResidencyYear(e.target.value)}
              placeholder="Select year"
            />
          )}

          {/* Income */}
          <Input
            id="calc-currentIncome"
            label="Current Annual Income ($)"
            type="number"
            min={0}
            value={currentIncome}
            onChange={(e) => setCurrentIncome(e.target.value)}
            placeholder="e.g. 65000"
          />

          {/* Debts */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              id="calc-studentDebt"
              label="Student Debt ($)"
              type="number"
              min={0}
              value={studentDebt}
              onChange={(e) => setStudentDebt(e.target.value)}
              placeholder="e.g. 200000"
            />
            <Input
              id="calc-otherDebts"
              label="Other Debts ($)"
              type="number"
              min={0}
              value={otherDebts}
              onChange={(e) => setOtherDebts(e.target.value)}
              placeholder="e.g. 15000"
            />
          </div>

          {/* Down payment */}
          <Input
            id="calc-downPayment"
            label="Savings for Down Payment ($)"
            type="number"
            min={0}
            value={downPaymentSavings}
            onChange={(e) => setDownPaymentSavings(e.target.value)}
            placeholder="e.g. 50000"
          />

          {/* Target property price (optional context) */}
          <Input
            id="calc-propertyPrice"
            label="Target Property Price (optional)"
            type="number"
            min={0}
            value={propertyPrice}
            onChange={(e) => setPropertyPrice(e.target.value)}
            placeholder="e.g. 800000"
          />

          <Button
            onClick={handleCalculate}
            disabled={!specialty || !careerStage}
            size="lg"
            className="w-full"
          >
            Calculate My Borrowing Power
          </Button>
        </div>
      </div>
    );
  }

  // ---- Results Phase -----------------------------------------------------
  return (
    <div className="mx-auto max-w-2xl">
      {result && <ResultsDisplay result={result} isUnlocked={isUnlocked} />}

      <EmailGateModal
        isOpen={showEmailGate}
        onClose={() => setShowEmailGate(false)}
        onSubmit={handleEmailSubmit}
      />

      <div className="mt-6 flex items-center justify-center gap-4">
        {!isUnlocked && (
          <Button variant="secondary" onClick={() => setShowEmailGate(true)}>
            Unlock Results
          </Button>
        )}
        <Button variant="ghost" onClick={handleStartOver}>
          Start Over
        </Button>
      </div>
    </div>
  );
}
