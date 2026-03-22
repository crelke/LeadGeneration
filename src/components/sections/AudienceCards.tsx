import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { GraduationCap, Stethoscope, Building2, ArrowRight } from "lucide-react";

const audiences = [
  {
    icon: GraduationCap,
    title: "Medical Residents & Fellows",
    description:
      "Buying your first home during residency is not only possible — it is one of the smartest financial moves you can make. Physician mortgage programs let you qualify based on your projected attending income, not your current resident salary.",
    features: [
      "$0 down payment options for residents and fellows",
      "Projected future income accepted for qualification",
      "Student debt excluded from debt-service ratios",
      "CMHC insurance waiver saves thousands",
      "Pre-approval before your CaRMS relocation",
    ],
    href: "/medical-residents",
  },
  {
    icon: Stethoscope,
    title: "New-to-Practice Physicians",
    description:
      "Just finished residency? You do not need two years of income history to qualify. Physician mortgage programs accept your employment contract or signed offer letter — even if you have not received your first paycheck yet.",
    features: [
      "No 2-year income history required",
      "Employment contract accepted as income proof",
      "100% financing available up to $1M+",
      "Employment can start up to 90 days after closing",
      "Competitive rates from multiple lenders",
    ],
    href: "/new-to-practice",
  },
  {
    icon: Building2,
    title: "Established & Incorporated Physicians",
    description:
      "Your accountant optimizes your tax structure, but that can make your line 150 income look deceptively low. We work with lenders who understand corporate add-backs, retained earnings, and gross-up calculations.",
    features: [
      "Corporate add-back income recognized",
      "Retained earnings and dividends considered",
      "Gross-up calculations for self-employed income",
      "Refinancing and home equity access",
      "Investment property financing available",
    ],
    href: "/established-physicians",
  },
] as const;

export function AudienceCards() {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl text-navy-800">
            Solutions for Every Stage of Your Medical Career
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {audiences.map((audience) => (
            <Card key={audience.title} className="flex flex-col">
              <div className="mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-accent-50 text-accent-600">
                  <audience.icon className="h-6 w-6" aria-hidden="true" />
                </div>
              </div>

              <h3 className="text-xl font-bold text-navy-800 mb-2">
                {audience.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                {audience.description}
              </p>

              <ul className="space-y-2 mb-6 flex-1">
                {audience.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href={audience.href}
                className="inline-flex items-center gap-1 text-accent-600 hover:text-accent-700 font-semibold text-sm transition-colors"
              >
                Learn More
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
