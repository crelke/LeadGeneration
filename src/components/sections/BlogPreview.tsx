import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/types/content";

interface BlogPreviewProps {
  posts: BlogPostMeta[];
}

export function BlogPreview({ posts }: BlogPreviewProps) {
  return (
    <section className="py-20 bg-white">
      <Container>
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl text-navy-800">
            Latest Resources for Medical Professionals
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Card key={post.slug} className="flex flex-col">
              <div className="mb-3">
                <span className="inline-block rounded-full bg-accent-50 text-accent-700 text-xs font-semibold px-3 py-1">
                  {post.category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-navy-800 mb-2 leading-snug">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-accent-600 transition-colors"
                >
                  {post.title}
                </Link>
              </h3>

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
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-accent-600 hover:text-accent-700 font-semibold transition-colors"
          >
            View All Resources
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
