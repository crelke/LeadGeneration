"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/types/content";

interface FAQAccordionProps {
  items: FAQItem[];
  heading?: string;
}

export function FAQAccordion({ items, heading }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <section className="py-16 bg-white">
      <Container size="narrow">
        {heading && (
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-navy-800">
              {heading}
            </h2>
          </div>
        )}

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={index}>
                <button
                  onClick={() => toggle(index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accent-600"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-navy-800">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={cn(
                    "grid transition-all duration-200",
                    isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-relaxed text-slate-600 pr-8">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
