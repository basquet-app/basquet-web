import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ProgressRingProps = {
  /** 0–100, drawn clockwise from 12 o'clock. */
  value: number;
  label: string;
  className?: string;
  children?: ReactNode;
};

const R = 26;
const C = 2 * Math.PI * R;

// A thin lime ring with content in the middle, e.g. how far through a season we are.
export function ProgressRing({ value, label, className, children }: ProgressRingProps) {
  const arc = (Math.min(100, Math.max(0, value)) / 100) * C;
  return (
    <div role="img" aria-label={label} className={cn("relative grid size-18 flex-none place-items-center", className)}>
      <svg viewBox="0 0 60 60" aria-hidden className="absolute inset-0 size-full -rotate-90">
        <circle cx="30" cy="30" r={R} fill="none" strokeWidth="4" className="stroke-glass-3" />
        <circle cx="30" cy="30" r={R} fill="none" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${arc} ${C}`} className="stroke-lime" />
      </svg>
      <div aria-hidden className="relative text-center">
        {children}
      </div>
    </div>
  );
}
