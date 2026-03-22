import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { LeadMagnetForm } from "@/components/forms/LeadMagnetForm";
import { TrustBar } from "@/components/sections/TrustBar";
import { guides } from "@/content/guides";
import { CheckCircle, FileText } from "lucide-react";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return guides.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) {
    return { title: "Guide Not Found" };
  }

  return {
    title: `${guide.title} | Free Download | Physician Mortgage Canada`,
    description: guide.description,
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = guides.find((g) => g.slug === slug);

  if (!guide) {
    notFound();
  }

  return (
    <>
      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Left: Guide Details */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                Free Guide
              </div>

              <h1 className="font-serif text-3xl md:text-4xl text-navy-800 leading-snug">
                {guide.title}
              </h1>

              <p className="text-lg text-slate-600 leading-relaxed">
                {guide.description}
              </p>

              <div>
                <h2 className="text-sm font-semibold text-navy-700 uppercase tracking-wider mb-3">
                  What You Will Learn
                </h2>
                <ul className="space-y-3">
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
              </div>
            </div>

            {/* Right: Lead Magnet Form */}
            <div className="lg:sticky lg:top-8">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-lg">
                <h2 className="font-serif text-xl text-navy-800 mb-2 text-center">
                  Get Your Free Copy
                </h2>
                <p className="text-sm text-slate-500 mb-6 text-center">
                  Enter your email and we will send the guide straight to your
                  inbox.
                </p>
                <LeadMagnetForm guideSlug={guide.slug} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <TrustBar />

      <section className="py-8">
        <Container size="narrow">
          <div className="text-center space-y-2">
            <p className="text-xs text-slate-400">
              Your information is kept confidential and is only used to deliver
              your guide and provide relevant mortgage information. We comply
              with CASL.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
