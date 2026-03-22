import Link from "next/link";
import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";
import {
  DollarSign,
  TrendingUp,
  Building2,
  MapPin,
  Shield,
  Lock,
  CheckCircle,
} from "lucide-react";

const stats = [
  {
    icon: DollarSign,
    label: "$0 Down Payment Options",
  },
  {
    icon: TrendingUp,
    label: "Projected Income Accepted",
  },
  {
    icon: Building2,
    label: "Corporate Add-Backs",
  },
  {
    icon: MapPin,
    label: "All Canadian Provinces",
  },
];

const trustIndicators = [
  "Licensed Mortgage Brokerage",
  "PIPEDA Compliant",
  "Serving Medical Professionals Across Canada",
];

export function Hero() {
  return (
    <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white">
      <Container className="py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Column */}
          <div className="space-y-8">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-[3.25rem] leading-tight tracking-tight">
              Mortgage Solutions Designed for Canadian Medical Professionals
            </h1>

            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl">
              Whether you&rsquo;re a medical resident with $0 to put down, a
              new physician without 2 years of income history, or an
              incorporated specialist navigating corporate tax structures — we
              specialize in making it work.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/calculator"
                className="inline-flex items-center justify-center rounded-lg bg-accent-600 hover:bg-accent-700 text-white font-semibold px-7 py-3.5 text-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                Calculate Your Borrowing Power
              </Link>
              <Link
                href="/get-started"
                className="inline-flex items-center justify-center rounded-lg border-2 border-white text-white hover:bg-white/10 font-semibold px-7 py-3.5 text-lg transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
              >
                Get Your Free Assessment
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 flex flex-col items-center text-center gap-3"
              >
                <stat.icon className="h-8 w-8 text-accent-400" aria-hidden="true" />
                <span className="text-sm font-medium text-slate-200">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicator Strip */}
        <div className="mt-16 pt-8 border-t border-white/15">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-sm text-slate-400">
            {trustIndicators.map((item, i) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
