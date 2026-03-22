import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { guides } from "@/content/guides";
import { CheckCircle, FileText, Download } from "lucide-react";

interface LeadMagnetPromoProps {
  guideSlug: "residency-relocation-guide" | "incorporated-doctors-checklist";
}

export function LeadMagnetPromo({ guideSlug }: LeadMagnetPromoProps) {
  const guide = guides.find((g) => g.slug === guideSlug);
  if (!guide) return null;

  return (
    <section className="py-16">
      <Container>
        <div className="bg-emerald-50 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Guide Details */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1">
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Free Guide
              </div>

              <h3 className="font-serif text-2xl md:text-3xl text-navy-800 leading-snug">
                {guide.title}
              </h3>

              <p className="text-slate-600 leading-relaxed">
                {guide.description}
              </p>

              <ul className="space-y-2.5">
                {guide.bulletPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle
                      className="h-4 w-4 mt-0.5 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <Link
                href={`/guide/${guide.slug}`}
                className="inline-flex items-center justify-center rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-7 py-3.5 text-base transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
              >
                Download Free Guide
              </Link>
            </div>

            {/* Stylized Document Cover */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-[280px]">
                {/* Shadow layer */}
                <div className="absolute inset-2 bg-navy-800/10 rounded-lg blur-xl" />

                {/* Document */}
                <div className="relative bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden">
                  {/* Header bar */}
                  <div className="bg-navy-800 px-6 py-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-2 w-2 rounded-full bg-accent-400" />
                      <div className="h-2 w-2 rounded-full bg-emerald-400" />
                      <div className="h-2 w-2 rounded-full bg-white/30" />
                    </div>
                    <FileText
                      className="h-8 w-8 text-white/80 mb-2"
                      aria-hidden="true"
                    />
                    <p className="text-white text-sm font-semibold leading-snug">
                      {guide.title}
                    </p>
                  </div>

                  {/* Body lines */}
                  <div className="px-6 py-6 space-y-3">
                    <div className="h-2.5 w-full bg-slate-100 rounded" />
                    <div className="h-2.5 w-5/6 bg-slate-100 rounded" />
                    <div className="h-2.5 w-4/6 bg-slate-100 rounded" />
                    <div className="h-6" />
                    <div className="h-2.5 w-full bg-slate-100 rounded" />
                    <div className="h-2.5 w-3/4 bg-slate-100 rounded" />
                    <div className="h-2.5 w-5/6 bg-slate-100 rounded" />
                    <div className="h-6" />
                    <div className="h-2.5 w-2/3 bg-emerald-100 rounded" />
                    <div className="h-2.5 w-1/2 bg-emerald-100 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
