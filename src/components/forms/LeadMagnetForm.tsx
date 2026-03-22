"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { guideDownloadSchema } from "@/lib/form-validation";

interface LeadMagnetFormProps {
  guideSlug: string;
  onSuccess?: () => void;
}

type FormState = "idle" | "loading" | "success" | "error";

export function LeadMagnetForm({ guideSlug, onSuccess }: LeadMagnetFormProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [caslConsent, setCaslConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = guideDownloadSchema.safeParse({
      firstName,
      email,
      caslConsent,
      guideSlug,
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

    setFormState("loading");

    try {
      const res = await fetch("/api/guide-download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      if (!res.ok) throw new Error("Request failed");

      setFormState("success");
      onSuccess?.();
    } catch {
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-center">
        <p className="font-semibold text-emerald-800">
          Check your inbox!
        </p>
        <p className="mt-1 text-sm text-emerald-700">
          We&apos;ve sent your free guide to {email}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        id={`lead-magnet-firstName-${guideSlug}`}
        label="First Name"
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        error={errors.firstName}
        placeholder="Your first name"
      />

      <Input
        id={`lead-magnet-email-${guideSlug}`}
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        placeholder="you@example.com"
      />

      <Checkbox
        id={`lead-magnet-casl-${guideSlug}`}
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

      {formState === "error" && (
        <p className="text-sm text-red-600" role="alert">
          Something went wrong. Please try again.
        </p>
      )}

      <Button
        type="submit"
        loading={formState === "loading"}
        className="w-full"
      >
        Download Free Guide
      </Button>
    </form>
  );
}
