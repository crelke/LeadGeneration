import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { AudienceCards } from "@/components/sections/AudienceCards";
import { CTABanner } from "@/components/sections/CTABanner";
import { BankComparison } from "@/components/sections/BankComparison";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { LeadMagnetPromo } from "@/components/sections/LeadMagnetPromo";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import StructuredData, {
  localBusinessSchema,
  faqPageSchema,
} from "@/components/seo/StructuredData";
import { faqsByPage } from "@/content/faq";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: siteConfig.siteName,
  description:
    "Physician mortgage solutions across Canada. $0 down payment options, projected income qualification, and student debt flexibility for medical residents, new-to-practice, and established physicians.",
};

export default function HomePage() {
  const generalFAQs = faqsByPage.general;

  return (
    <>
      <StructuredData data={localBusinessSchema()} />

      <Hero />

      <TrustBar variant="light" />

      <AudienceCards />

      <CTABanner
        heading="See What You Could Be Approved For"
        description="Our physician-specific calculator uses projected income multipliers, student debt exclusions, and real lender criteria to estimate your borrowing power."
        primaryCTA={{
          label: "Calculate Your Borrowing Power",
          href: "/calculator",
        }}
        variant="accent"
      />

      <BankComparison />

      <TestimonialCarousel />

      <LeadMagnetPromo guideSlug="residency-relocation-guide" />

      <FAQAccordion items={generalFAQs} heading="Frequently Asked Questions" />
      <StructuredData data={faqPageSchema(generalFAQs)} />

      <CTABanner
        heading="Ready to Get Started?"
        description="Get your personalized physician mortgage assessment in under 60 seconds."
        primaryCTA={{
          label: "Get Your Free Assessment",
          href: "/get-started",
        }}
        secondaryCTA={{
          label: "Learn More",
          href: "/about",
        }}
        variant="navy"
      />
    </>
  );
}
