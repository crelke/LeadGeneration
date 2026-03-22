import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { BorrowingCalculator } from "@/components/calculator/BorrowingCalculator";
import { TrustBar } from "@/components/sections/TrustBar";
import { CALCULATOR_DISCLAIMER } from "@/content/disclaimers";

export const metadata: Metadata = {
  title: "Physician Borrowing Power Calculator | Physician Mortgage Canada",
  description:
    "Estimate how much you could be approved for using physician-specific mortgage programs. Our calculator factors in projected income, student debt exclusions, and medical program benefits across Canadian lenders.",
};

export default function CalculatorPage() {
  return (
    <>
      <section className="py-12 md:py-16">
        <Container size="narrow">
          <div className="text-center mb-10">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-navy-800 mb-4">
              Medical Professional Borrowing Power Calculator
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              See how much you could be approved for using physician-specific
              lending programs. Our calculator factors in projected income,
              student debt exclusions, and medical program benefits.
            </p>
          </div>

          <BorrowingCalculator />
        </Container>
      </section>

      <TrustBar variant="dark" />

      <section className="py-8">
        <Container size="narrow">
          <p className="text-xs text-slate-400 leading-relaxed text-center">
            {CALCULATOR_DISCLAIMER}
          </p>
        </Container>
      </section>
    </>
  );
}
