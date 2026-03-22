import Link from "next/link";
import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import LicenseBadge from "./LicenseBadge";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Medical Residents", href: "/medical-residents" },
  { label: "New to Practice", href: "/new-to-practice" },
  { label: "Established Physicians", href: "/established-physicians" },
  { label: "Bank Programs", href: "/physician-mortgage-programs" },
];

const resourceLinks = [
  { label: "Borrowing Calculator", href: "/borrowing-calculator" },
  { label: "Blog", href: "/blog" },
  { label: "Residency Guide", href: "/residency-guide" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const additionalLanguages = siteConfig.languages.filter(
    (lang) => lang !== "English"
  );

  return (
    <footer className="bg-navy-900 text-white">
      {/* Main footer content */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Column 1: Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block">
              <span className="text-lg font-bold tracking-tight text-white">
                {siteConfig.siteName}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Specialized mortgage solutions for Canadian physicians and medical
              professionals at every stage of their career.
            </p>
            <div className="mt-4">
              <LicenseBadge className="text-slate-400" />
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Resources
            </h3>
            <ul className="mt-4 space-y-2.5">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              Contact
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <span className="flex items-center gap-2.5 text-sm text-slate-400">
                  <MapPin className="h-4 w-4 shrink-0" />
                  {siteConfig.address}
                </span>
              </li>
              {additionalLanguages.length > 0 && (
                <li>
                  <span className="flex items-center gap-2.5 text-sm text-slate-400">
                    <Globe className="h-4 w-4 shrink-0" />
                    Also serving in {additionalLanguages.join(", ")}
                  </span>
                </li>
              )}
            </ul>

            <Link
              href="/get-started"
              className="mt-6 inline-block rounded-lg bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-700"
            >
              Get Your Free Assessment
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-navy-950 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            {/* Legal links */}
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6" aria-label="Legal">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-xs text-slate-400 transition-colors hover:text-slate-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Copyright */}
            <p className="text-xs text-slate-500">
              &copy; {currentYear} {siteConfig.siteName}. All rights reserved.
            </p>
          </div>

          {/* Disclaimer */}
          <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
            All mortgage approvals are subject to meeting lender qualification
            criteria. Rates and terms are subject to change without notice.
          </p>
        </div>
      </div>
    </footer>
  );
}
