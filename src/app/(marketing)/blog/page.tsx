import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { Card } from "@/components/ui/Card";
import { CTABanner } from "@/components/sections/CTABanner";
import { ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/types/content";

export const metadata: Metadata = {
  title: "Medical Mortgage Resources & Blog | Physician Mortgage Canada",
  description:
    "Expert resources and guides for Canadian physicians navigating the mortgage process. Learn about zero down payment options, physician vs. conventional mortgages, and tips for incorporated doctors.",
};

const blogPosts: BlogPostMeta[] = [
  {
    slug: "zero-down-payment-residency",
    title: "Zero Down Payment Options for Medical Residents in Canada",
    excerpt:
      "Discover how medical residents can purchase a home with no down payment through physician-specific mortgage programs offered by major Canadian banks.",
    date: "2025-12-15",
    category: "Residents",
    readTime: "6 min read",
  },
  {
    slug: "physician-mortgage-vs-conventional",
    title: "Physician Mortgage vs. Conventional: What's the Difference?",
    excerpt:
      "A detailed comparison of physician mortgage programs and conventional mortgages, including qualification criteria, rates, and which option makes sense for your situation.",
    date: "2025-11-28",
    category: "Education",
    readTime: "7 min read",
  },
  {
    slug: "incorporated-doctor-mortgage-tips",
    title: "Mortgage Tips for Incorporated Doctors",
    excerpt:
      "How incorporation affects your mortgage application, what lenders look for in corporate financials, and strategies to maximize your borrowing power as an incorporated physician.",
    date: "2025-11-10",
    category: "Established Physicians",
    readTime: "8 min read",
  },
];

export default function BlogIndexPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-navy-800 py-16 md:py-20">
        <Container>
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog" },
              ]}
            />
          </div>
          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Resources for Medical Professionals
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            Practical mortgage knowledge written specifically for physicians at
            every career stage in Canada.
          </p>
        </Container>
      </section>

      {/* Blog Post Grid */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Card key={post.slug} className="flex flex-col">
                <div className="mb-3">
                  <span className="inline-block rounded-full bg-accent-50 text-accent-700 text-xs font-semibold px-3 py-1">
                    {post.category}
                  </span>
                </div>

                <h2 className="text-lg font-bold text-navy-800 mb-2 leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-accent-600 transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="text-sm text-slate-600 leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-100">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-CA", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span>{post.readTime}</span>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-accent-600 hover:text-accent-700 font-semibold text-sm mt-4 transition-colors"
                >
                  Read More
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <CTABanner
        heading="Have Questions About Your Mortgage Options?"
        description="Get a personalized assessment from a specialist who understands physician finances."
        primaryCTA={{ label: "Get Your Free Assessment", href: "/get-started" }}
        secondaryCTA={{ label: "Try the Calculator", href: "/calculator" }}
      />
    </>
  );
}
