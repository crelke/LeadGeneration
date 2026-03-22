import React from "react";
import { cn } from "@/lib/utils";

const sizeStyles = {
  default: "max-w-[1200px]",
  narrow: "max-w-3xl",
  wide: "max-w-7xl",
} as const;

export interface ContainerProps {
  className?: string;
  children: React.ReactNode;
  size?: keyof typeof sizeStyles;
}

export function Container({
  className,
  children,
  size = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto px-4 sm:px-6 lg:px-8",
        sizeStyles[size],
        className,
      )}
    >
      {children}
    </div>
  );
}
