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
  title: "Mortgages for Incorporated & Established Physicians | Physician Mortgage Canada",
  description:
    "Mortgage solutions for incorporated medical professionals in Canada. Corporate income add-backs, retained earnings integration, and T1/T2 tax optimization to unlock your true borrowing power.",
};

export default function EstablishedPhysiciansPage() {
  const establishedFAQs = faqsByPage.established;

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Established & Incorporated Physicians" },
        ]}
      />
      <StructuredData data={faqPageSchema(establishedFAQs)} />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 md:py-20">
        <Container>
          <div className="max-w-3xl">
            <p className="text-accent-400 font-semibold text-sm uppercase tracking-wider mb-4">
              Physician Mortgage Programs
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Mortgage Solutions for Incorporated Medical Professionals
            </h1>
            <p className="text-slate-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl">
              Your tax strategy should not limit your borrowing power. Physician
              mortgage programs understand corporate add-backs, retained
              earnings, and the T1/T2 split that defines your financial picture.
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

      {/* The Paradox Section */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              The Incorporated Physician Paradox
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Incorporation is one of the most effective tax planning strategies
              available to Canadian physicians. But it creates a mortgage
              problem: the same structures that minimize your personal tax
              liability also minimize the income that shows up on your personal
              tax return.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-slate-50 rounded-xl p-8">
              <h3 className="font-semibold text-navy-900 text-xl mb-4">
                What Your Accountant Sees
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="text-accent-600 font-bold mt-0.5">+</span>
                  <span>Corporate gross revenue of $500K-$800K+</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent-600 font-bold mt-0.5">+</span>
                  <span>Retained earnings building year over year</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent-600 font-bold mt-0.5">+</span>
                  <span>A carefully optimized salary-dividend split</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent-600 font-bold mt-0.5">+</span>
                  <span>Legitimate deductions reducing taxable income</span>
                </li>
              </ul>
            </div>
            <div className="bg-slate-50 rounded-xl p-8">
              <h3 className="font-semibold text-navy-900 text-xl mb-4">
                What a Conventional Lender Sees
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-0.5">-</span>
                  <span>A personal T1 showing $120K-$150K declared income</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-0.5">-</span>
                  <span>No recognition of corporate retained earnings</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-0.5">-</span>
                  <span>Dividends discounted or misunderstood</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-red-500 font-bold mt-0.5">-</span>
                  <span>A mortgage approval far below your actual capacity</span>
                </li>
              </ul>
            </div>
          </div>
          <p className="text-slate-600 text-lg text-center mt-10 max-w-2xl mx-auto">
            The result is physicians earning $400K or more per year being
            approved for mortgages that reflect a fraction of their true
            financial capacity. The better your tax planning, the worse your
            conventional mortgage outcome.
          </p>
        </Container>
      </section>

      {/* The Solution Section */}
      <section className="py-16 md:py-20 bg-slate-50">
        <Container>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
              How Physician Programs Unlock Your True Borrowing Power
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              Lenders with dedicated physician programs look beyond your T1 to
              evaluate the full picture of your incorporated practice.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Corporate Income Add-Backs
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Lenders add back eligible corporate expenses, retained earnings,
                and non-cash deductions to your declared personal income. This
                gross-up calculation reveals your actual earning power and can
                double or triple the income figure used for qualification.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Retained Earnings Integration
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Corporate retained earnings are not invisible to physician
                mortgage lenders. These programs evaluate your corporation's
                accumulated earnings as part of your overall financial profile,
                recognizing that retained earnings represent accessible wealth
                even when they have not been distributed as personal income.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                T1/T2 Tax Optimization Alignment
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Your accountant structures your salary, dividends, and corporate
                distributions to minimize tax. Physician mortgage lenders
                understand this structure and evaluate both your personal T1 and
                corporate T2 filings together, so your tax efficiency does not
                penalize your borrowing capacity.
              </p>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-200">
              <div className="w-12 h-12 bg-accent-100 text-accent-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
                </svg>
              </div>
              <h3 className="font-semibold text-navy-900 text-xl mb-3">
                Luxury Property Financing
              </h3>
              <p className="text-slate-600 leading-relaxed">
                With your full earning power recognized, you gain access to
                higher borrowing limits suited to the properties you are
                actually considering. Physician programs can accommodate
                financing well beyond the $1M threshold, with competitive rates
                on jumbo mortgage amounts.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Salary vs Dividends Section */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                Salary vs. Dividends: Mortgage Implications
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                How you extract income from your professional corporation has a
                direct impact on mortgage qualification. Understanding these
                implications helps you make informed decisions with your
                accountant.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-navy-800 text-white px-6 py-4">
                  <h3 className="font-semibold text-lg">Salary Income</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold mt-0.5">+</span>
                    <p className="text-slate-600 text-sm">
                      Counted at full face value by all lenders. A $200K salary
                      is recognized as $200K of qualifying income.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold mt-0.5">+</span>
                    <p className="text-slate-600 text-sm">
                      Creates RRSP contribution room, which can further support
                      financial planning and down payment strategies.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold mt-0.5">-</span>
                    <p className="text-slate-600 text-sm">
                      Higher personal tax rate compared to dividend income.
                      Increasing salary purely for mortgage purposes adds tax
                      cost.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-navy-800 text-white px-6 py-4">
                  <h3 className="font-semibold text-lg">Dividend Income</h3>
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-green-600 font-bold mt-0.5">+</span>
                    <p className="text-slate-600 text-sm">
                      Tax-efficient way to extract corporate income. The
                      dividend gross-up and tax credit mechanism can result in
                      lower effective tax rates.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold mt-0.5">-</span>
                    <p className="text-slate-600 text-sm">
                      Some lenders discount eligible dividends or apply
                      inconsistent gross-up calculations. A $100K dividend may
                      be counted as less than $100K of qualifying income.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold mt-0.5">-</span>
                    <p className="text-slate-600 text-sm">
                      Does not generate RRSP room, and some lenders view
                      dividend-only income as less stable than salary.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-accent-50 border border-accent-200 rounded-xl p-6 mt-8">
              <p className="text-accent-900 font-medium text-sm leading-relaxed">
                The ideal structure depends on your complete financial picture.
                A mortgage broker who specializes in physician lending works
                alongside your accountant to ensure your compensation structure
                optimizes for both tax efficiency and mortgage qualification.
              </p>
            </div>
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
              Tell us about your practice structure and financing goals. We will
              identify the programs that recognize your full corporate income
              and show you what you truly qualify for.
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
          items={establishedFAQs}
          heading="Incorporated Physician Mortgage FAQs"
        />
      </section>

      <LeadMagnetPromo guideSlug="incorporated-doctors-checklist" />

      <CTABanner
        heading="Your Corporation Should Be an Asset, Not a Barrier"
        description="Get a mortgage that reflects your true earning power. Our physician mortgage specialists understand corporate structures and will find the right program for you."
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
