import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import StructuredData, { articleSchema } from "@/components/seo/StructuredData";
import { CTABanner } from "@/components/sections/CTABanner";
import { LeadMagnetPromo } from "@/components/sections/LeadMagnetPromo";
import { siteConfig } from "@/content/site-config";
import { ArrowRight } from "lucide-react";

// ---------------------------------------------------------------------------
// Blog post data
// ---------------------------------------------------------------------------

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  relatedGuide?: "residency-relocation-guide" | "incorporated-doctors-checklist";
  content: string;
}

const blogPosts: BlogPost[] = [
  {
    slug: "zero-down-payment-residency",
    title: "Zero Down Payment Options for Medical Residents in Canada",
    excerpt:
      "Discover how medical residents can purchase a home with no down payment through physician-specific mortgage programs offered by major Canadian banks.",
    date: "2025-12-15",
    category: "Residents",
    readTime: "6 min read",
    relatedGuide: "residency-relocation-guide",
    content: `
<p>One of the most significant advantages available to medical residents in Canada is the ability to purchase a home with zero down payment. While conventional mortgage rules typically require a minimum 5% down payment, and properties over $500,000 require even more, physician mortgage programs operate under a different set of guidelines specifically designed for medical professionals.</p>

<h2>Why Banks Offer Zero Down Payment to Residents</h2>

<p>Major Canadian lenders recognize that medical residents are in a unique financial position. Despite earning a modest residency salary, these professionals are on a well-defined career path toward significantly higher income. Banks view lending to physicians as lower risk because of the historically low default rate among medical professionals and the predictability of physician career trajectories.</p>

<p>This is why institutions like BMO, Scotiabank, TD, and CIBC have developed programs that allow residents to qualify based on projected future income rather than current earnings. The result is that a PGY-1 resident earning a training salary can qualify for a mortgage as though they were already earning an attending physician's income.</p>

<h2>How the Programs Work</h2>

<p>Each bank structures its physician mortgage program differently, but the core principles are similar. BMO's Housecall program, for example, offers 100% financing on properties up to $1,000,000. This means a qualifying resident can purchase a home valued at up to one million dollars without contributing any down payment at all.</p>

<p>Scotiabank's Healthcare+ program also provides zero down payment options for residents, fellows, and physicians within their first three years of practice. TD's Medical Professional Mortgage extends eligibility to physicians within 10 years of completing residency, giving a broader window for those who may have waited before purchasing.</p>

<p>CIBC's Professional Edge program rounds out the options with preferred terms and reduced down payment requirements tailored to physicians at all career stages.</p>

<h2>CMHC Insurance Waiver: A Hidden Savings</h2>

<p>Under conventional mortgage rules, any purchase with less than 20% down payment requires CMHC mortgage default insurance. This insurance protects the lender and can cost tens of thousands of dollars, typically added to your mortgage balance. On a $750,000 property with 5% down, CMHC insurance alone could exceed $25,000.</p>

<p>Physician mortgage programs frequently waive this requirement. When you qualify through a physician-specific program with zero down, the CMHC insurance premium is often waived entirely. This represents one of the most significant financial advantages of these programs and is a benefit many residents are not aware of until they speak with a specialist broker.</p>

<h2>What You Need to Qualify</h2>

<p>The documentation requirements for residents are streamlined compared to conventional applications. Typically, you will need your CaRMS match letter or residency contract, a letter from your program director confirming your training status and expected completion date, government-issued identification, and a summary of your current debts and assets. Since lenders use projected income, T4 tax slips and Notices of Assessment are usually not required.</p>

<h2>Student Debt and Qualification</h2>

<p>A common concern among residents is whether their student debt will prevent qualification. Under physician mortgage programs, student line of credit payments are frequently excluded from debt-service ratio calculations or treated significantly more favorably than under conventional rules. This means your $200,000 student line of credit may have little to no impact on how much you can borrow for a home.</p>

<h2>Getting Started</h2>

<p>The ideal time to begin the mortgage process is as soon as you have your CaRMS match or residency contract in hand. Many residents successfully close on a property before their program start date, allowing them to move directly into their own home. A mortgage broker who specializes in physician lending can walk you through every step and ensure you are matched with the best program for your specific situation.</p>
`,
  },
  {
    slug: "physician-mortgage-vs-conventional",
    title: "Physician Mortgage vs. Conventional: What's the Difference?",
    excerpt:
      "A detailed comparison of physician mortgage programs and conventional mortgages, including qualification criteria, rates, and which option makes sense for your situation.",
    date: "2025-11-28",
    category: "Education",
    readTime: "7 min read",
    content: `
<p>If you are a physician exploring your mortgage options, you have likely heard that there are specialized programs available to you. But how exactly do these physician mortgage programs differ from a conventional mortgage, and when does it make sense to choose one over the other? This guide breaks down the key differences to help you make an informed decision.</p>

<h2>Income Qualification: The Fundamental Difference</h2>

<p>The single biggest difference between physician mortgages and conventional mortgages is how income is assessed. A conventional mortgage application relies heavily on your current, provable income. Lenders look at your T4 slips, Notices of Assessment, and employment history to determine how much you can borrow. For a medical resident earning a training salary, this approach severely limits borrowing power.</p>

<p>Physician mortgage programs take a fundamentally different approach. They recognize that your current income does not reflect your earning potential and allow you to qualify based on projected future income. A resident in family medicine, for instance, might qualify based on the average attending salary for their specialty rather than their current residency stipend. This difference alone can increase qualification amounts by hundreds of thousands of dollars.</p>

<h2>Down Payment Requirements</h2>

<p>Conventional mortgages in Canada require a minimum 5% down payment on the first $500,000 and 10% on the portion above $500,000. For an $800,000 home, that means at least $55,000 upfront. Add CMHC insurance premiums for any down payment under 20%, and the initial cash requirement grows further.</p>

<p>Physician mortgage programs dramatically reduce or eliminate this barrier. Multiple programs offer zero down payment options, and many waive CMHC insurance premiums that would otherwise apply. This can reduce the upfront cash requirement by $50,000 to $100,000 or more compared to a conventional mortgage of the same size.</p>

<h2>Treatment of Student Debt</h2>

<p>Conventional lenders include all debt obligations in their debt-service ratio calculations. A $200,000 student line of credit with monthly interest payments will significantly reduce how much a conventional lender is willing to offer. This is a major obstacle for many physicians, particularly those early in their careers.</p>

<p>Physician mortgage programs often exclude student line of credit payments from debt-service calculations or apply reduced weighting. The rationale is that medical student debt is an investment in a high-earning career, not a sign of financial risk. This more nuanced approach means your student debt may have minimal impact on your mortgage qualification.</p>

<h2>Interest Rates and Terms</h2>

<p>A common misconception is that physician mortgages come with higher interest rates as a trade-off for more flexible qualification. In practice, rates on physician mortgage products are competitive with, and sometimes better than, conventional rates. Banks compete for physician clients because of the long-term value of the relationship and the historically low default rates among medical professionals.</p>

<p>Term options are generally similar between physician and conventional mortgages. You can typically choose between fixed and variable rates across standard term lengths. Some physician programs also offer extended amortization periods up to 30 years, which can reduce monthly payments during lower-earning years.</p>

<h2>When Conventional Might Be Better</h2>

<p>Physician mortgages are not always the best choice. If you are an established physician with a strong income history, significant savings, and a 20% or greater down payment, a conventional mortgage might offer a slightly lower rate or better terms. Some physician programs also have eligibility windows. TD's program, for example, is designed for physicians within 10 years of completing residency.</p>

<p>The best approach is to compare both options side by side. A mortgage broker who specializes in physician lending can run the numbers for your specific situation across both physician-specific and conventional products, ensuring you get the best overall outcome regardless of which category the product falls into.</p>

<h2>Making the Right Choice</h2>

<p>The right mortgage depends on your career stage, financial situation, and homebuying timeline. For residents, fellows, and new-to-practice physicians, physician mortgage programs almost always provide a significant advantage. For established physicians, the comparison is worth running both ways. The key is working with someone who understands both options and can advise you based on your complete financial picture.</p>
`,
  },
  {
    slug: "incorporated-doctor-mortgage-tips",
    title: "Mortgage Tips for Incorporated Doctors",
    excerpt:
      "How incorporation affects your mortgage application, what lenders look for in corporate financials, and strategies to maximize your borrowing power as an incorporated physician.",
    date: "2025-11-10",
    category: "Established Physicians",
    readTime: "8 min read",
    relatedGuide: "incorporated-doctors-checklist",
    content: `
<p>Incorporation is a common and effective tax planning strategy for Canadian physicians. However, it introduces significant complexity to the mortgage application process. When your income flows through a professional corporation, conventional lenders see a lower personal income on your tax returns, which can dramatically reduce the mortgage amount you qualify for. Understanding how to present your corporate financials is essential to securing the best mortgage terms.</p>

<h2>Why Incorporation Complicates Mortgage Applications</h2>

<p>When you are incorporated, you have flexibility in how you pay yourself. Many physicians choose to take a modest salary and leave retained earnings in the corporation, or pay themselves through a combination of salary and dividends. From a tax planning perspective, this is smart. From a mortgage application perspective, it can be problematic.</p>

<p>Conventional lenders assess your personal income as declared on your T1 tax return. If your corporation earns $500,000 but you pay yourself a salary of $150,000, a conventional lender may only qualify you based on the $150,000. This creates a significant gap between your actual earning power and the mortgage amount you can access.</p>

<h2>Corporate Add-Backs: Your Key to Higher Qualification</h2>

<p>Physician-savvy lenders understand corporate structures and use a process called corporate add-backs to determine your true qualifying income. Add-backs allow the lender to add certain corporate expenses and retained earnings back to your declared personal income for qualification purposes.</p>

<p>Common add-backs include corporate retained earnings, non-cash expenses like depreciation and amortization, one-time or non-recurring expenses, discretionary expenses that are not essential to practice operations, and corporate taxes paid. When add-backs are applied correctly, your qualifying income can increase substantially, often doubling or tripling the amount a conventional lender would use.</p>

<h2>Gross-Up Calculations Explained</h2>

<p>Some lenders also apply a gross-up to dividend income. In Canada, eligible dividends are grossed up by 38% for tax purposes. Some lenders use this grossed-up amount when calculating qualifying income, which works in your favor. If you paid yourself $100,000 in eligible dividends, the grossed-up amount would be $138,000 for qualification purposes.</p>

<p>Understanding how different lenders treat salary versus dividends versus retained earnings is critical. A mortgage broker who works regularly with incorporated physicians will know which lenders offer the most favorable calculation methods for your specific income structure.</p>

<h2>Document Preparation</h2>

<p>Getting your documentation right is one of the most impactful things you can do as an incorporated physician applying for a mortgage. At a minimum, you should prepare your T2 corporate tax returns for the most recent two to three fiscal years, your corporate financial statements (preferably an Accountant Prepared or Review Engagement report), your personal T1 tax returns and Notices of Assessment, a corporate income summary showing salary, dividends, and retained earnings, and articles of incorporation or a professional corporation certificate.</p>

<p>Working with your accountant before you apply can make a significant difference. Ask them to prepare a clear breakdown of how your corporate income is structured and to identify which expenses could be added back for mortgage qualification. A well-prepared application package signals to the lender that you are organized and that your corporate income is legitimate and sustainable.</p>

<h2>Common Mistakes to Avoid</h2>

<p>The most common mistake incorporated physicians make is applying to a lender that does not understand professional corporations. Many conventional lenders and even some bank branches are not equipped to handle add-back calculations properly. This results in unnecessarily low qualification amounts and wasted time.</p>

<p>Another frequent error is inconsistency between corporate and personal tax returns. If your accountant files your corporate return on a different fiscal year-end than your personal tax year, make sure you can explain the timing differences to the lender. Inconsistencies raise questions and slow down the approval process.</p>

<p>Finally, avoid making significant changes to your corporate structure or income distribution in the year before applying for a mortgage. Lenders look for consistency and predictability. A sudden shift from salary to dividends or a large one-time withdrawal from retained earnings can complicate your application.</p>

<h2>Working with the Right Broker</h2>

<p>As an incorporated physician, the mortgage broker you work with matters more than for almost any other type of borrower. A broker who specializes in physician lending will know exactly which lenders accept add-backs, how to present your corporate financials for the best outcome, and how to structure your application to maximize your approval amount. The difference between a generalist broker and a physician specialist can translate to hundreds of thousands of dollars in additional borrowing power.</p>
`,
  },
];

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function getRelatedPosts(currentSlug: string): BlogPost[] {
  return blogPosts.filter((p) => p.slug !== currentSlug);
}

// ---------------------------------------------------------------------------
// Next.js page exports
// ---------------------------------------------------------------------------

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: `${post.title} | ${siteConfig.siteName}`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.slug);

  return (
    <>
      <StructuredData
        data={articleSchema({
          title: post.title,
          date: post.date,
          description: post.excerpt,
          url: `${siteConfig.siteUrl}/blog/${post.slug}`,
        })}
      />

      {/* Header */}
      <section className="bg-navy-800 py-12 md:py-16">
        <Container size="narrow">
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: post.title },
              ]}
            />
          </div>

          <div className="mb-3">
            <span className="inline-block rounded-full bg-accent-500/20 text-accent-300 text-xs font-semibold px-3 py-1">
              {post.category}
            </span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl text-white mb-4 leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-3 text-sm text-slate-400">
            <span>{siteConfig.brokerName}</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-CA", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span aria-hidden="true">&middot;</span>
            <span>{post.readTime}</span>
          </div>
        </Container>
      </section>

      {/* Article Body */}
      <section className="py-12 md:py-16">
        <Container size="narrow">
          <article
            className="prose prose-slate prose-lg max-w-none
              prose-headings:font-serif prose-headings:text-navy-800
              prose-a:text-accent-600 prose-a:no-underline hover:prose-a:underline
              prose-p:leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </Container>
      </section>

      {/* Related Guide Promo */}
      {post.relatedGuide && <LeadMagnetPromo guideSlug={post.relatedGuide} />}

      {/* CTA Banner */}
      <CTABanner
        heading="Ready to Explore Your Mortgage Options?"
        description="Get a personalized assessment from a broker who specializes in physician mortgages across Canada."
        primaryCTA={{ label: "Get Your Free Assessment", href: "/get-started" }}
        secondaryCTA={{ label: "Try the Calculator", href: "/calculator" }}
        variant="navy"
      />

      {/* Related Posts */}
      <section className="py-16 bg-slate-50">
        <Container size="narrow">
          <h2 className="font-serif text-2xl text-navy-800 mb-8 text-center">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {relatedPosts.map((related) => (
              <Link
                key={related.slug}
                href={`/blog/${related.slug}`}
                className="group block rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-accent-50 text-accent-700 text-xs font-semibold px-3 py-1 mb-3">
                  {related.category}
                </span>
                <h3 className="font-bold text-navy-800 group-hover:text-accent-600 transition-colors mb-2 leading-snug">
                  {related.title}
                </h3>
                <p className="text-sm text-slate-500 line-clamp-2">
                  {related.excerpt}
                </p>
                <span className="inline-flex items-center gap-1 text-accent-600 text-sm font-semibold mt-3">
                  Read More
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
