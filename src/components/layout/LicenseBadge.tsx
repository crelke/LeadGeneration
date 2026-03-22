import { siteConfig } from "@/content/site-config";
import { cn } from "@/lib/utils";

interface LicenseBadgeProps {
  className?: string;
}

export default function LicenseBadge({ className }: LicenseBadgeProps) {
  return (
    <p
      className={cn(
        "text-xs tracking-wide",
        className
      )}
    >
      {siteConfig.brokerageName} | Lic. {siteConfig.licenseNumber}
    </p>
  );
}
