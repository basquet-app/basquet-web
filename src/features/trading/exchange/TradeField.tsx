"use client";

import { useId, type ReactNode } from "react";
import { sanitizeAmount } from "@/lib/amount";
import { cn } from "@/lib/cn";

type TradeFieldProps = {
  label: string;
  /** What the amount is in, shown as a chip on the right: USDC or the basket. */
  unit: ReactNode;
  value: string;
  /** Left out for a read-only field, such as what you receive. */
  onChange?: (value: string) => void;
  invalid?: boolean;
  className?: string;
};

// One side of the trade, like an exchange's Spend and Receive boxes: a small label, the amount, and what it's in.
export function TradeField({ label, unit, value, onChange, invalid, className }: TradeFieldProps) {
  const id = useId();
  return (
    <div className={cn("flex items-center gap-3 rounded-md border border-line bg-glass-1 px-4 py-3 focus-within-ring", invalid && "border-down", className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <label htmlFor={id} className="text-caption text-ink-3">{label}</label>
        <div className="flex items-baseline gap-0.5 text-title tabular-nums">
          <span aria-hidden className="text-ink-3">$</span>
          <input
            id={id}
            inputMode="decimal"
            autoComplete="off"
            placeholder="0.00"
            readOnly={!onChange}
            value={value}
            onChange={(e) => onChange?.(sanitizeAmount(e.target.value))}
            aria-invalid={invalid || undefined}
            className="w-full min-w-0 bg-transparent caret-lime outline-none placeholder:text-ink-3 read-only:text-ink-2"
          />
        </div>
      </div>
      <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-glass-2 py-1 pr-3 pl-1 text-small font-semibold">{unit}</span>
    </div>
  );
}
