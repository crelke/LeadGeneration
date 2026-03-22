"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { inlineContactSchema } from "@/lib/form-validation";

type FormState = "idle" | "loading" | "success" | "error";

export function InlineContactForm() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [caslConsent, setCaslConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = inlineContactSchema.safeParse({
      firstName,
      email,
      phone: phone || undefined,
      message: message || undefined,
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

    setFormState("loading");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          source: "inline-contact",
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setFormState("success");
    } catch {
      setFormState("error");
    }
  };

  if (formState === "success") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5 text-center">
        <p className="font-semibold text-emerald-800">
          Thank you!
        </p>
        <p className="mt-1 text-sm text-emerald-700">
          Norbert will be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          id="inline-firstName"
          label="First Name"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          error={errors.firstName}
          placeholder="Your first name"
        />
        <Input
          id="inline-email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={errors.email}
          placeholder="you@example.com"
        />
      </div>

      <Input
        id="inline-phone"
        label="Phone (optional)"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        error={errors.phone}
        placeholder="(416) 555-1234"
      />

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="inline-message"
          className="text-sm font-medium text-slate-700"
        >
          Brief Message (optional)
        </label>
        <textarea
          id="inline-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={500}
          rows={3}
          placeholder="Tell us briefly about your situation..."
          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 transition-colors duration-200 focus:border-accent-500 focus:outline-none focus:ring-2 focus:ring-accent-200"
        />
        {errors.message && (
          <p className="text-sm text-red-600" role="alert">
            {errors.message}
          </p>
        )}
        <p className="text-right text-xs text-slate-400">
          {message.length}/500
        </p>
      </div>

      <Checkbox
        id="inline-caslConsent"
        checked={caslConsent}
        onChange={setCaslConsent}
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
        Get in Touch
      </Button>
    </form>
  );
}
