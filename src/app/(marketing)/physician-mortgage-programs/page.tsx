import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import StructuredData, { faqPageSchema } from "@/components/seo/StructuredData";
import { BankComparison } from "@/components/sections/BankComparison";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { CTABanner } from "@/components/sections/CTABanner";
import { TestimonialCarousel } from "@/components/sections/TestimonialCarousel";
import { faqsByPage } from "@/content/faq";

export const metadata: Metadata = {
  title:
    "Physician Mortgage Programs | Canadian Banks Comparison | Physician Mortgage Canada",
  description:
    "Compare physician mortgage programs from Scotiabank, BMO, TD, and CIBC. See down payment options, income verification requirements, and eligibility for medical residents, fellows, and practicing physicians in Canada.",
};

export default function PhysicianMortgageProgramsPage() {
  const generalFaqs = faqsByPage.general;

  return (
    <>
      <StructuredData data={faqPageSchema(generalFaqs)} />

      {/* Hero Header */}
      <section className="bg-navy-800 py-16 md:py-20">
        <Container>
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Physician Mortgage Programs" },
              ]}
            />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-4 max-w-3xl">
            Physician Mortgage Programs from Major Canadian Banks
          </h1>
          <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
            Canadian banks have developed specialized mortgage programs that
            recognize the unique financial profile of medical professionals.
            These programs account for projected future earnings, high student
            debt loads, and non-traditional employment timelines to help
            physicians purchase homes earlier in their careers.
          </p>
        </Container>
      </section>

      {/* Bank Comparison Table */}
      <BankComparison />

      {/* Mortgage Broker Value Section */}
      <section className="py-16 bg-slate-50">
        <Container size="narrow">
          <h2 className="font-serif text-2xl md:text-3xl text-navy-800 mb-6 text-center">
            How a Mortgage Broker Helps You Navigate These Programs
          </h2>
          <div className="prose prose-slate max-w-none text-slate-600 space-y-4">
            <p>
              Each of the major bank programs listed above has different
              eligibility criteria, financing limits, and application
              requirements. Navigating these options on your own means
              approaching each bank individually, filling out multiple
              applications, and trying to compare offers that may not be
              presented in the same format.
            </p>
            <p>
              A mortgage broker who specializes in physician lending has direct
              access to all of these programs and understands the nuances that
              matter for your specific career stage. Whether you are a medical
              resident using projected income, a new-to-practice physician with
              a signed employment contract, or an established doctor with a
              professional corporation, a specialist broker can match you with
              the right program and negotiate on your behalf.
            </p>
            <p>
              Working with a broker also means you benefit from a single
              application process. Your broker prepares your documentation once
              and submits it to the lenders most likely to approve you with the
              best terms. This saves time, protects your credit score from
              multiple hard inquiries, and ensures you do not miss programs you
              may not have known about.
            </p>
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <FAQAccordion
        items={generalFaqs}
        heading="Frequently Asked Questions About Physician Mortgages"
      />

      {/* CTA Banner */}
      <CTABanner
        heading="Let Us Find the Best Program for You"
        description="Every physician's financial situation is different. Let Norbert compare programs across all major lenders and find the mortgage that fits your career stage and goals."
        primaryCTA={{ label: "Get Your Free Assessment", href: "/get-started" }}
        secondaryCTA={{
          label: "Try the Calculator",
          href: "/calculator",
        }}
        variant="navy"
      />

      {/* Testimonials */}
      <TestimonialCarousel />
    </>
  );
}
