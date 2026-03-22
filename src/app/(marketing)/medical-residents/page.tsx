import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { LeadMagnetPromo } from "@/components/sections/LeadMagnetPromo";
import { InlineContactForm } from "@/components/forms/InlineContactForm";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import StructuredData, { faqPageSchema } from "@/components/seo/StructuredData";
import { faqsByPage } from "@/content/faq";

export const metadata: Metadata = {
  title: "Physician Mortgages for Medical Residents & Fellows | Physician Mortgage Canada",
  description:
    "Buy a home during residency with $0 down. Qualify using projected attending income, exclude student debt from calculations, and get CaRMS relocation support. Explore physician mortgage programs built for Canadian medical residents.",
};

const incomeProjections = [
  { stage: "PGY-1 / PGY-2 Resident", projectedIncome: "$185,000", note: "Based on specialty averages" },
  { stage: "PGY-3+ Senior Resident", projectedIncome: "$225,000", note: "Increased with seniority" },
  { stage: "New Family Medicine Physician", projectedIncome: "$225,000", note: "Fee-for-service average" },
  { stage: "New Specialist (e.g., Neurosurgery)", projectedIncome: "$300,000+", note: "Specialty-dependent" },
];

export default function MedicalResidentsPage() {
  const residentFAQs = faqsByPage.residents;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Medical Residents" },
        ]}
      />
      <StructuredData data={faqPageSchema(residentFAQs)} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-accent-400 font-semibold text-sm uppercase tracking-wider mb-4">
              Physician Mortgage Programs
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Mortgages Designed for Medical Residents &amp; Fellows
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
              Purchase a home with $0 down, qualify using your projected attending
              income instead of your current salary, and get support navigating
              CaRMS relocations across Canada.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center rounded-lg bg-accent-600 text-white hover:bg-accent-700 font-semibold px-7 py-3.5 text-lg transition-colors duration-200"
              >
                Calculate Your Borrowing Power
              </Link>
              <Link
                href="/get-started"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white text-white hover:bg-white/10 font-semibold px-7 py-3.5 text-lg transition-colors duration-200"
              >
                Get Started
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* The Challenge Section */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              Why Standard Mortgages Fail Residents
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Traditional lenders evaluate you based on your current income and
              existing debt. As a medical resident, that means they see a modest
              salary of $60,000 to $75,000 paired with $150,000 or more in
              student debt. The result? Your Gross Debt Service (GDS) and Total
              Debt Service (TDS) ratios disqualify you from nearly every
              conventional mortgage product on the market.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                $
              </div>
              <h3 className="font-semibold text-navy-900 text-lg mb-2">
                Modest Resident Salary
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                At $60K-$75K per year, your current income does not reflect
                your true earning trajectory. Banks see the number today and
                ignore the career ahead.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                %
              </div>
              <h3 className="font-semibold text-navy-900 text-lg mb-2">
                High Debt-Service Ratios
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Student loan payments push your GDS and TDS ratios well beyond
                conventional limits, even though your debt is an investment in
                a high-earning career.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                ?
              </div>
              <h3 className="font-semibold text-navy-900 text-lg mb-2">
                No Down Payment Savings
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                After a decade of post-secondary education, most residents have
                not had the opportunity to accumulate down payment savings,
                creating yet another barrier.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* The Solution Section */}
      <section className="py-16 md:py-20 bg-slate-50">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              How Physician Mortgage Programs Solve This
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Canadian lenders have built dedicated programs that recognize the
              financial reality of medical training. Here is how they work in
              your favor.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                $0
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                $0 Down Payment
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Programs like BMO Housecall offer 100% financing on properties
                up to $1,000,000. No down payment. No CMHC mortgage default
                insurance premiums. You keep your cash for relocation costs,
                furnishing, and an emergency reserve.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                ^
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Projected Income Qualification
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Instead of your current resident salary, lenders qualify you
                based on the projected income for your medical specialty. A
                PGY-1 in orthopedics is not evaluated as a $65K earner but
                as a future physician whose specialty commands a substantially
                higher income.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                -
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Student Debt Flexibility
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Multiple lender programs exclude student line of credit payments
                from your debt-service ratio calculations entirely. Others apply
                reduced payment assumptions. Either way, your six-figure student
                debt stops being a barrier to homeownership.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4 text-xl font-bold">
                >>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                CaRMS Relocation Support
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Matched to a program in a new city? You can begin the mortgage
                application and even close on a property before your residency
                start date. Some programs allow employment to begin up to 90
                days after closing, so you are not scrambling for housing on
                day one.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Income Projection Table */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                How Projected Income Works
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Lenders use projected income figures based on your training
                stage and specialty to determine qualification. These figures
                reflect average attending incomes and are used in place of your
                current earnings.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-navy-800 text-white">
                    <th className="text-left py-4 px-6 font-semibold rounded-tl-lg">
                      Training Stage
                    </th>
                    <th className="text-left py-4 px-6 font-semibold">
                      Projected Income Used
                    </th>
                    <th className="text-left py-4 px-6 font-semibold rounded-tr-lg">
                      Note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {incomeProjections.map((row, index) => (
                    <tr
                      key={row.stage}
                      className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
                    >
                      <td className="py-4 px-6 text-navy-900 font-medium">
                        {row.stage}
                      </td>
                      <td className="py-4 px-6 text-accent-700 font-semibold">
                        {row.projectedIncome}
                      </td>
                      <td className="py-4 px-6 text-slate-500 text-sm">
                        {row.note}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-500 text-sm mt-4 italic">
              Projected income figures are estimates based on available lender
              program data and Canadian physician income averages. Actual figures
              used by lenders may vary.
            </p>
          </div>
        </Container>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-20 bg-slate-50">
        <Container size="narrow">
          <div className="text-center mb-10">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Get Your Personalized Assessment
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed max-w-xl mx-auto">
              Tell us about your situation and we will show you what physician
              mortgage programs are available for your training stage, specialty,
              and financial profile.
            </p>
          </div>
          <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
            <InlineContactForm />
          </div>
        </Container>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20 bg-white">
        <FAQAccordion
          items={residentFAQs}
          heading="Resident Mortgage FAQs"
        />
      </section>

      <LeadMagnetPromo guideSlug="residency-relocation-guide" />

      <CTABanner
        heading="Ready to Buy Your First Home?"
        description="Find out what you qualify for as a medical resident. No credit check, no commitment, and results in under 60 seconds."
        primaryCTA={{
          label: "Get Your Free Assessment",
          href: "/get-started",
        }}
        secondaryCTA={{
          label: "Calculate Borrowing Power",
          href: "/calculator",
        }}
        variant="navy"
      />
    </>
  );
}
