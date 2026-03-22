import { z } from "zod";

// ---------------------------------------------------------------------------
// Canadian provinces & territories
// ---------------------------------------------------------------------------

export const CANADIAN_PROVINCES = [
  "AB",
  "BC",
  "MB",
  "NB",
  "NL",
  "NS",
  "NT",
  "NU",
  "ON",
  "PE",
  "QC",
  "SK",
  "YT",
] as const;

export type CanadianProvince = (typeof CANADIAN_PROVINCES)[number];

export const PROVINCE_LABELS: Record<CanadianProvince, string> = {
  AB: "Alberta",
  BC: "British Columbia",
  MB: "Manitoba",
  NB: "New Brunswick",
  NL: "Newfoundland and Labrador",
  NS: "Nova Scotia",
  NT: "Northwest Territories",
  NU: "Nunavut",
  ON: "Ontario",
  PE: "Prince Edward Island",
  QC: "Quebec",
  SK: "Saskatchewan",
  YT: "Yukon",
};

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

const canadianPhoneRegex = /^(\+1)?[\s.-]?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/;

// ---------------------------------------------------------------------------
// Calculator email gate
// ---------------------------------------------------------------------------

export const calculatorLeadSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  email: z.string().email("Please enter a valid email address"),
  caslConsent: z.literal(true, {
    errorMap: () => ({ message: "You must consent to be contacted" }),
  }),
});

export type CalculatorLeadFormData = z.infer<typeof calculatorLeadSchema>;

// ---------------------------------------------------------------------------
// Quiz funnel (full lead capture)
// ---------------------------------------------------------------------------

export const quizFunnelLeadSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(canadianPhoneRegex, "Please enter a valid Canadian phone number")
    .optional()
    .or(z.literal("")),
  province: z.enum(CANADIAN_PROVINCES, {
    errorMap: () => ({ message: "Please select your province" }),
  }),
  caslConsent: z.literal(true, {
    errorMap: () => ({ message: "You must consent to be contacted" }),
  }),
  careerStage: z.string().min(1, "Please select your career stage"),
  propertyGoal: z.string().min(1, "Please select your property goal"),
  timeline: z.string().min(1, "Please select your timeline"),
  approximateIncome: z.string().min(1, "Please select your income range"),
  downPaymentSavings: z.string().min(1, "Please select your savings range"),
  hasExistingProperty: z.boolean(),
});

export type QuizFunnelLeadFormData = z.infer<typeof quizFunnelLeadSchema>;

// ---------------------------------------------------------------------------
// Guide download
// ---------------------------------------------------------------------------

export const guideDownloadSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  email: z.string().email("Please enter a valid email address"),
  caslConsent: z.literal(true, {
    errorMap: () => ({ message: "You must consent to be contacted" }),
  }),
  guideSlug: z.string(),
});

export type GuideDownloadFormData = z.infer<typeof guideDownloadSchema>;

// ---------------------------------------------------------------------------
// Inline contact form
// ---------------------------------------------------------------------------

export const inlineContactSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .regex(canadianPhoneRegex, "Please enter a valid Canadian phone number")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .max(500, "Message must be 500 characters or less")
    .optional()
    .or(z.literal("")),
  caslConsent: z.literal(true, {
    errorMap: () => ({ message: "You must consent to be contacted" }),
  }),
});

export type InlineContactFormData = z.infer<typeof inlineContactSchema>;
