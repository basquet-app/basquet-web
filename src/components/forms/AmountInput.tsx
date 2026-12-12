"use client";

import { useId } from "react";
import { Chip } from "@/components/ui/Chip";
import { useControllableState } from "@/hooks/useControllableState";
import { amountHint, sanitizeAmount } from "@/lib/amount";
import { cn } from "@/lib/cn";

type AmountInputProps = {
  label?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  quick?: number[];
  balance?: number;
  min?: number;
  note?: string;
  showAvailable?: boolean;
  /** White instead of lime for the picked quick amount. */
  neutral?: boolean;
  /** "Sell" treats balance as what you hold, for the over-limit message. */
  side?: "Buy" | "Sell" | "Withdraw";
  /** What a sell is out of, for the over-limit message; "this basket" when left out. */
  holding?: string;
  /** Keep the label for screen readers only, when the big number speaks for itself. */
  hideLabel?: boolean;
  /** Adds a Max chip that fills in this amount, e.g. everything you can withdraw. */
  max?: number;
  className?: string;
};

export function AmountInput({ label = "Amount", value, defaultValue = "", onChange, quick = [5, 25, 100], balance, min, note, showAvailable, neutral, side, holding, hideLabel, max, className }: AmountInputProps) {
  const id = useId();
  const [current, setCurrent] = useControllableState(value, defaultValue, onChange);
  const hint = amountHint({ value: current, balance, min, note, side, holding, showAvailable });
  const n = parseFloat(current) || 0;
  return (
    <div className={cn("flex flex-col items-center gap-4 px-4 py-6", className)}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-small font-medium text-ink-2"}>
        {label}
      </label>
      <div className={cn("flex max-w-full items-baseline justify-center rounded-md px-3 text-amount text-ink tabular-nums focus-within-ring", current.length > 8 && "text-display", current.length > 11 && "text-title")}>
        <span aria-hidden className="text-ink-2">$</span>
        <span className="inline-grid min-w-0">
          <span aria-hidden className="invisible col-start-1 row-start-1 pr-1 whitespace-pre">{current || "0"}</span>
          <input
            id={id}
            inputMode="decimal"
            size={1}
            autoComplete="off"
            placeholder="0"
            value={current}
            onChange={(e) => setCurrent(sanitizeAmount(e.target.value))}
            aria-invalid={hint?.error || undefined}
            aria-describedby={hint ? `${id}-hint` : undefined}
            className="col-start-1 row-start-1 w-full min-w-0 bg-transparent caret-lime outline-none placeholder:text-ink-3"
          />
        </span>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {quick.map((q) => (
          <Chip key={q} pressed={n === q} neutral={neutral} onClick={() => setCurrent(String(q))}>
            ${q}
          </Chip>
        ))}
        {max != null ? (
          <Chip disabled={max <= 0} pressed={n > 0 && n === max} neutral={neutral} onClick={() => setCurrent(max.toFixed(2))}>
            Max
          </Chip>
        ) : null}
      </div>
      {hint ? (
        <p id={`${id}-hint`} className={cn("text-center text-small", hint.error ? "text-down" : "text-ink-2")}>
          {hint.text}
        </p>
      ) : null}
    </div>
  );
}
