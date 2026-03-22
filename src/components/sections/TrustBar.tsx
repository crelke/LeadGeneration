import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import { Shield, Lock, Award, MapPin } from "lucide-react";

const trustItems = [
  { icon: Shield, label: "Licensed Brokerage" },
  { icon: Lock, label: "Bank-Level Encryption" },
  { icon: Award, label: "Specialist in Physician Mortgages" },
  { icon: MapPin, label: "All Canadian Provinces" },
];

interface TrustBarProps {
  variant?: "light" | "dark";
}

export function TrustBar({ variant = "light" }: TrustBarProps) {
  const isLight = variant === "light";

  return (
    <section
      className={cn(
        "py-6",
        isLight
          ? "bg-slate-50 border-y border-slate-200"
          : "bg-navy-800 text-white"
      )}
    >
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {trustItems.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5">
              <item.icon
                className={cn(
                  "h-5 w-5 shrink-0",
                  isLight ? "text-navy-600" : "text-accent-400"
                )}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "text-sm font-medium",
                  isLight ? "text-slate-700" : "text-slate-200"
                )}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
