import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { QuizFunnel } from "@/components/forms/QuizFunnel";
import { TrustBar } from "@/components/sections/TrustBar";

export const metadata: Metadata = {
  title: "Get Your Physician Mortgage Assessment | Physician Mortgage Canada",
  description:
    "Answer a few quick questions and receive a customized physician mortgage strategy based on your medical career stage, financial situation, and homebuying goals.",
};

export default function GetStartedPage() {
  return (
    <>
      <section className="py-12 md:py-16">
        <Container size="narrow">
          <div className="text-center mb-10">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-navy-800 mb-4">
              Your Personalized Physician Mortgage Assessment
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Answer a few quick questions and Norbert will provide a customized
              mortgage strategy for your medical career stage.
            </p>
          </div>

          <QuizFunnel />
        </Container>
      </section>

      <TrustBar />

      <section className="py-6">
        <Container size="narrow">
          <div className="flex items-center justify-center gap-3 text-xs text-slate-400">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-slate-600 underline"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <Link
              href="/disclaimer"
              className="transition-colors hover:text-slate-600 underline"
            >
              Disclaimer
            </Link>
          </div>
          <p className="text-xs text-slate-400 text-center mt-2 max-w-xl mx-auto">
            Your information is kept confidential and is only used to provide
            you with a personalized mortgage assessment. We comply with
            Canada&apos;s Anti-Spam Legislation (CASL).
          </p>
        </Container>
      </section>
    </>
  );
}
