import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQAccordion } from "@/components/sections/FAQAccordion";
import { InlineContactForm } from "@/components/forms/InlineContactForm";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import StructuredData, { faqPageSchema } from "@/components/seo/StructuredData";
import { faqsByPage } from "@/content/faq";

export const metadata: Metadata = {
  title: "Mortgages for New-to-Practice Physicians | Physician Mortgage Canada",
  description:
    "Just finished residency? Qualify for a mortgage without 2 years of income history. Physician mortgage programs accept employment contracts, use specialty-based income projections, and offer preferred rates for newly practicing doctors across Canada.",
};

const specialtyIncomes = [
  { specialty: "Family Medicine", projectedIncome: "$225,000", approvalEstimate: "Up to $750K" },
  { specialty: "Internal Medicine", projectedIncome: "$275,000", approvalEstimate: "Up to $900K" },
  { specialty: "General Surgery", projectedIncome: "$325,000", approvalEstimate: "Up to $1.1M" },
  { specialty: "Anesthesiology", projectedIncome: "$350,000", approvalEstimate: "Up to $1.2M" },
  { specialty: "Cardiology", projectedIncome: "$375,000", approvalEstimate: "Up to $1.3M" },
  { specialty: "Orthopedic Surgery", projectedIncome: "$400,000", approvalEstimate: "Up to $1.4M" },
  { specialty: "Ophthalmology", projectedIncome: "$350,000", approvalEstimate: "Up to $1.2M" },
  { specialty: "Radiology", projectedIncome: "$350,000", approvalEstimate: "Up to $1.2M" },
];

export default function NewToPracticePage() {
  const ntpFAQs = faqsByPage["new-to-practice"];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "New-to-Practice Physicians" },
        ]}
      />
      <StructuredData data={faqPageSchema(ntpFAQs)} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-accent-400 font-semibold text-sm uppercase tracking-wider mb-4">
              Physician Mortgage Programs
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Mortgage Solutions for Newly Practicing Physicians
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
              You have the income but not the two-year history banks typically
              require. Physician mortgage programs waive traditional income
              verification and qualify you based on your employment contract and
              specialty.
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
              The Income History Problem
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              You have completed years of medical training and secured a staff
              position that pays well into six figures. But conventional lenders
              want two years of Notices of Assessment (NOAs) showing that income
              level. As a newly practicing physician, you cannot provide that
              documentation yet.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                2
              </div>
              <h3 className="font-semibold text-navy-900 text-lg mb-2">
                Two-Year NOA Requirement
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Traditional lenders require two consecutive years of tax
                assessments at your current income level. Newly practicing
                physicians cannot meet this threshold.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                T4
              </div>
              <h3 className="font-semibold text-navy-900 text-lg mb-2">
                Income Transition Gap
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Your most recent T4 shows a resident salary of $65K-$75K, but
                your new contract is for $250K or more. Conventional underwriting
                averages these figures down.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                &lt;&gt;
              </div>
              <h3 className="font-semibold text-navy-900 text-lg mb-2">
                Non-Standard Employment
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Fee-for-service, locum, and contract structures do not fit
                neatly into conventional income verification models, even when
                the income is substantial and reliable.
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
              How Physician Programs Work for New Attendings
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Dedicated physician mortgage programs replace outdated income
              verification with criteria that actually reflect your financial
              reality.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                No Income History Required
              </h3>
              <p className="text-slate-600 leading-relaxed">
                A signed employment contract or offer letter replaces two years
                of NOAs. Some programs also accept average income data for your
                specialty. You qualify based on where you are going, not where
                you have been.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Specialty-Based Qualification
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Your medical discipline directly influences your approval
                amount. Specialists in higher-earning fields can qualify for
                larger mortgages because lenders reference established income
                data for each specialty across Canada.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Flexible Start Dates
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Your employment does not need to have started at the time of
                closing. Many programs allow your position to begin up to 90
                days after the mortgage closes, giving you time to relocate,
                settle in, and start your practice without housing pressure.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Premium Rate Access
              </h3>
              <p className="text-slate-600 leading-relaxed">
                As a medical professional, you gain access to preferred rate
                tiers that are not available through standard mortgage channels.
                Physician programs recognize the low default risk associated
                with medical professionals and price accordingly.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Specialty Income Comparison */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                Qualification by Specialty
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed max-w-2xl mx-auto">
                Your medical specialty influences both the projected income
                lenders use and the mortgage amount you can qualify for. Below
                are representative figures based on Canadian physician income
                data.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-navy-800 text-white">
                    <th className="text-left py-4 px-6 font-semibold rounded-tl-lg">
                      Specialty
                    </th>
                    <th className="text-left py-4 px-6 font-semibold">
                      Projected Income
                    </th>
                    <th className="text-left py-4 px-6 font-semibold rounded-tr-lg">
                      Estimated Approval Range
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {specialtyIncomes.map((row, index) => (
                    <tr
                      key={row.specialty}
                      className={index % 2 === 0 ? "bg-slate-50" : "bg-white"}
                    >
                      <td className="py-4 px-6 text-navy-900 font-medium">
                        {row.specialty}
                      </td>
                      <td className="py-4 px-6 text-accent-700 font-semibold">
                        {row.projectedIncome}
                      </td>
                      <td className="py-4 px-6 text-slate-600">
                        {row.approvalEstimate}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-slate-500 text-sm mt-4 italic">
              Projected incomes and approval estimates are illustrative. Actual
              qualification depends on your complete financial profile, credit
              history, property location, and the specific lender program. Rates
              and terms are subject to change.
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
              Share your specialty and employment details. We will identify the
              best physician mortgage programs for your situation and show you
              what you can qualify for today.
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
          items={ntpFAQs}
          heading="New-to-Practice Mortgage FAQs"
        />
      </section>

      <CTABanner
        heading="Start Your Next Chapter with Confidence"
        description="You earned the income. Now let us help you unlock the mortgage to match. Get your personalized physician mortgage assessment today."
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
