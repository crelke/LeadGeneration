"use client";

import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Quote } from "lucide-react";
import { testimonials } from "@/content/testimonials";

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isFading, setIsFading] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (index === activeIndex) return;
      setIsFading(true);
      setTimeout(() => {
        setActiveIndex(index);
        setIsFading(false);
      }, 300);
    },
    [activeIndex]
  );

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const next = (activeIndex + 1) % testimonials.length;
      goTo(next);
    }, 5000);

    return () => clearInterval(interval);
  }, [activeIndex, isPaused, goTo]);

  const current = testimonials[activeIndex];

  return (
    <section className="py-16 bg-slate-50">
      <Container size="narrow">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-navy-800">
            Trusted by Medical Professionals Across Canada
          </h2>
        </div>

        <div
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={cn(
              "text-center transition-opacity duration-300",
              isFading ? "opacity-0" : "opacity-100"
            )}
          >
            <Quote
              className="h-10 w-10 text-accent-200 mx-auto mb-6"
              aria-hidden="true"
            />

            <blockquote className="text-lg md:text-xl italic text-slate-700 leading-relaxed max-w-2xl mx-auto mb-8">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="space-y-1">
              <p className="font-semibold text-navy-800">{current.name}</p>
              <p className="text-sm text-slate-500">
                {current.specialty} &middot; {current.province}
              </p>
            </div>
          </div>

          {/* Navigation Dots */}
          <div
            className="flex items-center justify-center gap-2 mt-10"
            role="tablist"
            aria-label="Testimonial navigation"
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === activeIndex}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => goTo(i)}
                className={cn(
                  "h-2.5 rounded-full transition-all duration-300",
                  i === activeIndex
                    ? "w-8 bg-accent-600"
                    : "w-2.5 bg-slate-300 hover:bg-slate-400"
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
