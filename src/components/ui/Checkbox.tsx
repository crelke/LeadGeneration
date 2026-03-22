import React from "react";
import { cn } from "@/lib/utils";

export interface CheckboxProps {
  label: React.ReactNode;
  error?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  id: string;
  className?: string;
}

export function Checkbox({
  label,
  error,
  checked,
  onChange,
  id,
  className,
}: CheckboxProps) {
  const errorId = `${id}-error`;

  return (
    <div className={cn("flex flex-col gap-1", className)}>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          defaultChecked={undefined}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-accent-600 focus:ring-2 focus:ring-accent-200 focus:ring-offset-1"
        />
        <label
          htmlFor={id}
          className="cursor-pointer text-sm text-slate-700 [&_a]:text-accent-600 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-accent-700"
        >
          {label}
        </label>
      </div>
      {error && (
        <p id={errorId} className="ml-7 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
