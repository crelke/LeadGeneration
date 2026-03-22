import type { GuideInfo } from "@/types/content";

export const guides: GuideInfo[] = [
  {
    slug: "residency-relocation-guide",
    title: "The Physician's Residency Relocation & Homebuying Guide",
    description:
      "A step-by-step guide for medical residents relocating for their CaRMS match. Covers everything from pre-approval timelines to closing on a home before your start date, with specific advice for navigating physician mortgage programs as a resident.",
    bulletPoints: [
      "When to start the mortgage process relative to your CaRMS match timeline",
      "How projected income qualification works and what documents you need from your program",
      "Comparing $0 down physician programs across Scotiabank, BMO, TD, and CIBC",
      "Understanding CMHC insurance waivers and how they save you thousands",
      "A city-by-city cost-of-living snapshot for major Canadian residency programs",
      "Checklist of every document you need to get pre-approved as a resident",
    ],
    pdfPath: "/guides/residency-relocation-guide.pdf",
  },
  {
    slug: "incorporated-doctors-checklist",
    title: "Mortgage Document Checklist for Incorporated Physicians",
    description:
      "A comprehensive preparation checklist for established physicians who are incorporated and looking to purchase, refinance, or access home equity. Covers corporate add-backs, income documentation, and how to present your financials for the best possible approval.",
    bulletPoints: [
      "Complete list of corporate and personal documents lenders require from incorporated physicians",
      "How corporate add-backs work and which expenses can be added back to your qualifying income",
      "Gross-up calculations explained: converting corporate income to lender-friendly figures",
      "Tips for working with your accountant to prepare T2 corporate returns for mortgage applications",
      "How retained earnings, dividends, and salary splits affect your borrowing power",
      "Common mistakes incorporated physicians make on mortgage applications and how to avoid them",
    ],
    pdfPath: "/guides/incorporated-doctors-checklist.pdf",
  },
];
