import Link from "next/link";
import MinimalHeader from "@/components/layout/MinimalHeader";
import LicenseBadge from "@/components/layout/LicenseBadge";
import { siteConfig } from "@/content/site-config";

export default function LandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <MinimalHeader />
      <main className="min-h-screen">{children}</main>
      <footer className="border-t border-slate-200 bg-slate-50 py-6">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <LicenseBadge className="text-slate-400" />
          <div className="mt-2 flex items-center justify-center gap-3 text-xs text-slate-400">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-slate-600"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true">&middot;</span>
            <span>
              &copy; {currentYear} {siteConfig.siteName}
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
