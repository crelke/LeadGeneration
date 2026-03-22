"use client";

import Link from "next/link";
import { X, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import LicenseBadge from "./LicenseBadge";

const navLinks = [
  { label: "Medical Residents", href: "/medical-residents" },
  { label: "New to Practice", href: "/new-to-practice" },
  { label: "Established Physicians", href: "/established-physicians" },
  { label: "Bank Programs", href: "/physician-mortgage-programs" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-50 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-in panel */}
      <div
        className={`fixed right-0 top-0 z-50 flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {/* Close button */}
        <div className="flex items-center justify-end border-b border-slate-100 px-4 py-3">
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close navigation"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 overflow-y-auto px-4 py-2">
          <ul className="space-y-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-navy-700"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact info */}
        <div className="border-t border-slate-100 px-6 py-4">
          <div className="space-y-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-3 text-sm text-slate-600 transition-colors hover:text-navy-700"
            >
              <Phone className="h-4 w-4 shrink-0" />
              {siteConfig.phone}
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 text-sm text-slate-600 transition-colors hover:text-navy-700"
            >
              <Mail className="h-4 w-4 shrink-0" />
              {siteConfig.email}
            </a>
          </div>

          <Link
            href="/get-started"
            onClick={onClose}
            className="mt-4 block w-full rounded-lg bg-accent-600 px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-accent-700"
          >
            Get Your Free Assessment
          </Link>
        </div>

        {/* License badge */}
        <div className="border-t border-slate-100 px-6 py-3">
          <LicenseBadge className="text-center text-slate-400" />
        </div>
      </div>
    </>
  );
}
