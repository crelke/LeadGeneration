import React from "react";
import { cn } from "@/lib/utils";

export interface CardProps {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}

export function Card({ className, children, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-xl bg-white shadow-md p-6 border border-slate-100",
        hover && "hover:shadow-lg hover:-translate-y-0.5 transition",
        className,
      )}
    >
      {children}
    </div>
  );
}
