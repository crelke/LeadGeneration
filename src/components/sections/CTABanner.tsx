import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

interface CTABannerProps {
  heading: string;
  description: string;
  primaryCTA: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  variant?: "accent" | "navy";
}

export function CTABanner({
  heading,
  description,
  primaryCTA,
  secondaryCTA,
  variant = "accent",
}: CTABannerProps) {
  const isAccent = variant === "accent";

  return (
    <section className="py-12">
      <Container>
        <div
          className={cn(
            "rounded-2xl px-8 py-14 md:px-16 text-center text-white",
            isAccent ? "bg-accent-600" : "bg-navy-800"
          )}
        >
          <h2 className="font-serif text-3xl md:text-4xl mb-4">{heading}</h2>
          <p
            className={cn(
              "text-lg max-w-2xl mx-auto mb-8",
              isAccent ? "text-accent-100" : "text-slate-300"
            )}
          >
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={primaryCTA.href}
              className={cn(
                "inline-flex items-center justify-center rounded-lg font-semibold px-7 py-3.5 text-lg transition-colors duration-200",
                isAccent
                  ? "bg-white text-accent-700 hover:bg-accent-50"
                  : "bg-accent-600 text-white hover:bg-accent-700"
              )}
            >
              {primaryCTA.label}
            </Link>

            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className="inline-flex items-center justify-center rounded-lg border-2 border-white text-white hover:bg-white/10 font-semibold px-7 py-3.5 text-lg transition-colors duration-200"
              >
                {secondaryCTA.label}
              </Link>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
