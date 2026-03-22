import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { InlineContactForm } from "@/components/forms/InlineContactForm";
import { siteConfig } from "@/content/site-config";
import { LICENSING_DISCLAIMER } from "@/content/disclaimers";
import { Heart, Users, Clock, Shield, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title:
    "About Norbert Sajko | Physician Mortgage Specialist | Physician Mortgage Canada",
  description:
    "Meet Norbert Sajko, a senior financial advisor specializing in physician mortgages. With experience across finance, construction, and healthcare, Norbert provides tailored mortgage solutions for medical professionals across Canada.",
};

const coreValues = [
  {
    icon: Users,
    title: "Client-First Approach",
    description:
      "Every recommendation is made with your best interests in mind, not the lender's.",
  },
  {
    icon: MessageSquare,
    title: "Advocacy",
    description:
      "Norbert advocates on your behalf and negotiates with lending departments to secure the best possible terms.",
  },
  {
    icon: Shield,
    title: "Financial Education",
    description:
      "Understanding your mortgage is just as important as getting approved. Norbert ensures you know exactly what you are signing.",
  },
  {
    icon: Clock,
    title: "Efficient & Respectful of Your Time",
    description:
      "Medical professionals have demanding schedules. The process is streamlined to minimize the time you spend on paperwork.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero Header */}
      <section className="bg-navy-800 py-16 md:py-20">
        <Container>
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "About" },
              ]}
            />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Meet Norbert Sajko
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            Physician Mortgage Specialist &middot; Senior Financial Advisor
          </p>
        </Container>
      </section>

      {/* Bio Section */}
      <section className="py-16 md:py-20">
        <Container size="narrow">
          <div className="space-y-6 text-slate-700 leading-relaxed">
            <p className="text-xl font-medium text-navy-800 italic">
              &ldquo;Passionate about educating, empowering and helping you to
              save money.&rdquo;
            </p>

            <p>
              With a background as a senior financial advisor and experience
              spanning finance, construction, and healthcare, Norbert brings a
              uniquely well-rounded perspective to mortgage lending. He
              understands the financial challenges medical professionals face at
              every career stage, from the student debt burden of residency to
              the complexities of incorporated practice ownership.
            </p>

            <p>
              Norbert places a strong emphasis on financially educating his
              clients. He believes that understanding how your mortgage works is
              just as important as securing a good rate. Every client receives a
              tailored solution built around their specific situation, career
              trajectory, and long-term financial goals.
            </p>

            <p className="text-xl font-medium text-navy-800 italic">
              &ldquo;Teaching people how to save money gives me
              goosebumps.&rdquo;
            </p>

            <p>
              What sets Norbert apart is his commitment to client-centered care.
              He puts your interests first, advocates on your behalf with
              lenders, and negotiates directly with underwriting departments to
              find the best solutions for your situation. He respects your time
              and works efficiently to ensure a smooth, headache-free mortgage
              experience.
            </p>
          </div>

          {/* Core Values */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <value.icon
                  className="h-6 w-6 text-accent-600 mb-3"
                  aria-hidden="true"
                />
                <h3 className="font-semibold text-navy-800 mb-1">
                  {value.title}
                </h3>
                <p className="text-sm text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Areas of Focus */}
      <section className="py-16 bg-slate-50">
        <Container size="narrow">
          <h2 className="font-serif text-2xl md:text-3xl text-navy-800 mb-8 text-center">
            Areas of Focus
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {siteConfig.areasOfFocus.map((area) => (
              <div
                key={area}
                className="flex items-center gap-3 rounded-lg bg-white border border-slate-200 px-4 py-3"
              >
                <Heart
                  className="h-4 w-4 text-accent-500 shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm font-medium text-navy-800">
                  {area}
                </span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Languages */}
      <section className="py-12">
        <Container size="narrow">
          <h2 className="font-serif text-2xl text-navy-800 mb-4 text-center">
            Languages
          </h2>
          <div className="flex items-center justify-center gap-4">
            {siteConfig.languages.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center rounded-full bg-navy-50 text-navy-700 text-sm font-medium px-4 py-1.5"
              >
                {lang}
              </span>
            ))}
          </div>
        </Container>
      </section>

      {/* Licensing */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <Container size="narrow">
          <h2 className="font-serif text-2xl text-navy-800 mb-4 text-center">
            Licensing
          </h2>
          <div className="text-center space-y-2">
            <p className="text-sm text-slate-600">
              <span className="font-semibold">Brokerage:</span>{" "}
              {siteConfig.brokerageName}
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold">License Number:</span>{" "}
              {siteConfig.licenseNumber}
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-semibold">Serving:</span>{" "}
              {siteConfig.provinces}
            </p>
            <p className="text-xs text-slate-400 mt-4 max-w-xl mx-auto">
              {LICENSING_DISCLAIMER}
            </p>
          </div>
        </Container>
      </section>

      {/* CTA with Inline Contact Form */}
      <section className="py-16 md:py-20">
        <Container size="narrow">
          <div className="text-center mb-10">
            <h2 className="font-serif text-2xl md:text-3xl text-navy-800 mb-3">
              Ready to Get Started?
            </h2>
            <p className="text-slate-600 max-w-lg mx-auto">
              Reach out to Norbert directly. Whether you have a quick question
              or are ready to begin the mortgage process, he will get back to
              you within 24 hours.
            </p>
          </div>

          <div className="max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm">
            <InlineContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
