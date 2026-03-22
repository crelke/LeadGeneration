"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import {
  calculatorLeadSchema,
  type CalculatorLeadFormData,
} from "@/lib/form-validation";

interface EmailGateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CalculatorLeadFormData) => void;
}

export function EmailGateModal({
  isOpen,
  onClose,
  onSubmit,
}: EmailGateModalProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [caslConsent, setCaslConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = calculatorLeadSchema.safeParse({
      firstName,
      email,
      caslConsent,
    });

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as string;
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setLoading(true);
    try {
      onSubmit(parsed.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="See Your Results">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <p className="text-sm text-slate-600">
          Enter your details below to unlock your personalized borrowing power
          estimate and recommended programs.
        </p>

        <Input
          id="gate-firstName"
          label="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={errors.firstName}
          placeholder="Your first name"
        />

        <Input
          id="gate-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          placeholder="you@example.com"
        />

        <Checkbox
          id="gate-caslConsent"
          checked={caslConsent}
          onChange={setCaslConsent}
          error={errors.caslConsent}
          label={
            <>
              I agree to receive mortgage information.{" "}
              <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                View our Privacy Policy
              </a>
            </>
          }
        />

        <Button type="submit" loading={loading} className="mt-2 w-full">
          See My Results
        </Button>
      </form>
    </Modal>
  );
}
