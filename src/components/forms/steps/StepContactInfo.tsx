"use client";

import React from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Checkbox } from "@/components/ui/Checkbox";
import {
  CANADIAN_PROVINCES,
  PROVINCE_LABELS,
  type CanadianProvince,
} from "@/lib/form-validation";

interface StepContactInfoProps {
  values: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    province: string;
    caslConsent: boolean;
  };
  errors: Record<string, string>;
  onChange: (field: string, value: string | boolean) => void;
}

const provinceOptions = CANADIAN_PROVINCES.map((code) => ({
  value: code,
  label: PROVINCE_LABELS[code as CanadianProvince],
}));

export function StepContactInfo({
  values,
  errors,
  onChange,
}: StepContactInfoProps) {
  return (
    <div>
      <h2 className="mb-2 text-2xl font-bold text-navy-800">
        Almost done! How can we reach you?
      </h2>
      <p className="mb-6 text-slate-600">
        We&apos;ll send your personalized assessment and next steps.
      </p>

      <div className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="quiz-firstName"
            label="First Name"
            value={values.firstName}
            onChange={(e) => onChange("firstName", e.target.value)}
            error={errors.firstName}
            placeholder="First name"
          />
          <Input
            id="quiz-lastName"
            label="Last Name"
            value={values.lastName}
            onChange={(e) => onChange("lastName", e.target.value)}
            error={errors.lastName}
            placeholder="Last name"
          />
        </div>

        <Input
          id="quiz-email"
          label="Email Address"
          type="email"
          value={values.email}
          onChange={(e) => onChange("email", e.target.value)}
          error={errors.email}
          placeholder="you@example.com"
        />

        <Input
          id="quiz-phone"
          label="Phone Number (optional)"
          type="tel"
          value={values.phone}
          onChange={(e) => onChange("phone", e.target.value)}
          error={errors.phone}
          placeholder="(416) 555-1234"
        />

        <Select
          id="quiz-province"
          label="Province / Territory"
          options={provinceOptions}
          value={values.province}
          onChange={(e) => onChange("province", e.target.value)}
          error={errors.province}
          placeholder="Select your province"
        />

        <Checkbox
          id="quiz-caslConsent"
          checked={values.caslConsent}
          onChange={(checked) => onChange("caslConsent", checked)}
          error={errors.caslConsent}
          label={
            <>
              I consent to being contacted about mortgage options.{" "}
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                View our Privacy Policy
              </a>
            </>
          }
        />
      </div>
    </div>
  );
}
