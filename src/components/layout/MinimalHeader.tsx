import Link from "next/link";
import { siteConfig } from "@/content/site-config";
import LicenseBadge from "./LicenseBadge";

export default function MinimalHeader() {
  return (
    <header className="border-b border-slate-100 bg-white py-6">
      <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <Link href="/" className="inline-block">
          <span className="text-xl font-bold tracking-tight text-navy-800">
            {siteConfig.siteName}
          </span>
        </Link>
        <div className="mt-1">
          <LicenseBadge className="text-slate-400" />
        </div>
      </div>
    </header>
  );
}
