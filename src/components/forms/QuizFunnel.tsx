"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { quizFunnelLeadSchema } from "@/lib/form-validation";
import { StepCareerStage } from "./steps/StepCareerStage";
import { StepPropertyGoal } from "./steps/StepPropertyGoal";
import { StepTimeline } from "./steps/StepTimeline";
import { StepFinancial } from "./steps/StepFinancial";
import { StepContactInfo } from "./steps/StepContactInfo";

const TOTAL_STEPS = 5;

const STEP_LABELS = [
  "Career",
  "Goal",
  "Timeline",
  "Finances",
  "Contact",
];

interface QuizFormData {
  careerStage: string;
  propertyGoal: string;
  timeline: string;
  approximateIncome: string;
  downPaymentSavings: string;
  hasExistingProperty: boolean;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  province: string;
  caslConsent: boolean;
}

const INITIAL_DATA: QuizFormData = {
  careerStage: "",
  propertyGoal: "",
  timeline: "",
  approximateIncome: "",
  downPaymentSavings: "",
  hasExistingProperty: false,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  province: "",
  caslConsent: false,
};

// Defines which fields must be non-empty for each step.
const STEP_REQUIRED_FIELDS: (keyof QuizFormData)[][] = [
  ["careerStage"],
  ["propertyGoal"],
  ["timeline"],
  ["approximateIncome", "downPaymentSavings"],
  ["firstName", "lastName", "email", "province", "caslConsent"],
];

export function QuizFunnel() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<QuizFormData>(INITIAL_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [direction, setDirection] = useState<"next" | "back">("next");

  const updateField = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for the field as the user edits
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateCurrentStep = (): boolean => {
    const required = STEP_REQUIRED_FIELDS[currentStep];
    const stepErrors: Record<string, string> = {};

    for (const field of required) {
      const value = formData[field];
      if (typeof value === "boolean") {
        if (field === "caslConsent" && !value) {
          stepErrors[field] = "You must consent to be contacted";
        }
      } else if (!value || value.trim() === "") {
        stepErrors[field] = "This field is required";
      }
    }

    // On the final step, run full Zod validation for email / phone format
    if (currentStep === TOTAL_STEPS - 1) {
      const parsed = quizFunnelLeadSchema.safeParse(formData);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          const key = issue.path[0] as string;
          if (!stepErrors[key]) {
            stepErrors[key] = issue.message;
          }
        }
      }
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = async () => {
    if (!validateCurrentStep()) return;

    if (currentStep === TOTAL_STEPS - 1) {
      // Final submit
      setSubmitting(true);
      try {
        await fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            source: "quiz-funnel",
          }),
        });
        setSubmitted(true);
      } catch {
        setErrors({ _form: "Something went wrong. Please try again." });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    setDirection("next");
    setCurrentStep((s) => s + 1);
  };

  const handleBack = () => {
    setDirection("back");
    setCurrentStep((s) => Math.max(0, s - 1));
    setErrors({});
  };

  // ---- Success state ------------------------------------------------------
  if (submitted) {
    return (
      <div className="mx-auto max-w-lg text-center">
        <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
          <svg
            className="h-8 w-8 text-emerald-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="mb-2 text-2xl font-bold text-navy-800">
          Thank You, {formData.firstName}!
        </h2>
        <p className="text-slate-600">
          Your personalized mortgage assessment is being prepared. Norbert will
          be in touch within 24 hours to discuss your options and next steps.
        </p>
      </div>
    );
  }

  // ---- Step renderer ------------------------------------------------------
  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <StepCareerStage
            value={formData.careerStage}
            onChange={(v) => updateField("careerStage", v)}
          />
        );
      case 1:
        return (
          <StepPropertyGoal
            value={formData.propertyGoal}
            onChange={(v) => updateField("propertyGoal", v)}
          />
        );
      case 2:
        return (
          <StepTimeline
            value={formData.timeline}
            onChange={(v) => updateField("timeline", v)}
          />
        );
      case 3:
        return (
          <StepFinancial
            values={{
              approximateIncome: formData.approximateIncome,
              downPaymentSavings: formData.downPaymentSavings,
              hasExistingProperty: formData.hasExistingProperty,
            }}
            onChange={updateField}
          />
        );
      case 4:
        return (
          <StepContactInfo
            values={{
              firstName: formData.firstName,
              lastName: formData.lastName,
              email: formData.email,
              phone: formData.phone,
              province: formData.province,
              caslConsent: formData.caslConsent,
            }}
            errors={errors}
            onChange={updateField}
          />
        );
      default:
        return null;
    }
  };

  const isLastStep = currentStep === TOTAL_STEPS - 1;

  return (
    <div className="mx-auto max-w-2xl">
      {/* Progress bar */}
      <div className="mb-8">
        <ProgressBar
          currentStep={currentStep + 1}
          totalSteps={TOTAL_STEPS}
          labels={STEP_LABELS}
        />
      </div>

      {/* Step content with transition */}
      <div
        key={currentStep}
        className="animate-fadeSlide"
        style={{
          // @ts-expect-error -- custom CSS variable for animation direction
          "--slide-dir": direction === "next" ? "1" : "-1",
        }}
      >
        {renderStep()}
      </div>

      {/* Form-level error */}
      {errors._form && (
        <p className="mt-4 text-center text-sm text-red-600" role="alert">
          {errors._form}
        </p>
      )}

      {/* Navigation buttons */}
      <div className="mt-8 flex items-center justify-between">
        {currentStep > 0 ? (
          <Button variant="secondary" onClick={handleBack}>
            Back
          </Button>
        ) : (
          <div />
        )}
        <Button onClick={handleNext} loading={submitting}>
          {isLastStep ? "Get My Assessment" : "Next"}
        </Button>
      </div>
    </div>
  );
}
