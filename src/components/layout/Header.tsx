"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import LicenseBadge from "./LicenseBadge";
import MobileNav from "./MobileNav";

const navLinks = [
  { label: "Medical Residents", href: "/medical-residents" },
  { label: "New to Practice", href: "/new-to-practice" },
  { label: "Established Physicians", href: "/established-physicians" },
  { label: "Bank Programs", href: "/physician-mortgage-programs" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export default function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50">
        {/* License bar */}
        <div className="bg-navy-800 py-1 text-center">
          <LicenseBadge className="text-white/80" />
        </div>

        {/* Main nav bar */}
        <div className="border-b border-slate-100 bg-white shadow-sm">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            {/* Logo / Site name */}
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2"
            >
              <span className="text-lg font-bold tracking-tight text-navy-800">
                {siteConfig.siteName}
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-navy-700"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              <Link
                href="/get-started"
                className="rounded-lg bg-accent-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-700"
              >
                Get Your Free Assessment
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileNavOpen(true)}
              className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-800 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />
    </>
  );
}
