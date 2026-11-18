"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

type WeightStepperProps = {
  label: string;
  value: number;
  /** The most this stock can take while every other stock keeps at least 1%. */
  max: number;
  onSet: (pct: number) => void;
};

const NUDGE = "grid size-7 place-items-center rounded-full text-ink-2 transition-colors hover:bg-glass-3 hover:text-ink focus-ring disabled:opacity-40 disabled:hover:bg-transparent";

// The app's − 30% + pill: the buttons move a weight by 1%, and clicking the number lets you type any weight. What you type
// applies when you press Enter or click away; an empty field keeps the old value.
export function WeightStepper({ label, value, max, onSet }: WeightStepperProps) {
  const [typed, setTyped] = useState<string | null>(null);
  const done = () => {
    const n = parseInt(typed ?? "", 10);
    if (Number.isFinite(n)) onSet(n);
    setTyped(null);
  };
  return (
    <span className="inline-flex flex-none items-center rounded-full bg-glass-2 p-1 shadow-hairline">
      <button type="button" aria-label={`Less ${label}`} disabled={value <= 1} onClick={() => onSet(value - 1)} className={NUDGE}>
        <Icon name="minus" size={14} strokeWidth={2} />
      </button>
      {typed === null ? (
        <button type="button" aria-label={`${label} weight, ${value}%. Click to type a weight.`} onClick={() => setTyped("")} className="h-7 w-12 rounded-full text-center text-control font-semibold tabular-nums focus-ring">
          {value}%
        </button>
      ) : (
        <input
          aria-label={`${label} weight`}
          autoFocus
          inputMode="numeric"
          value={typed}
          placeholder={String(value)}
          onChange={(e) => setTyped(e.target.value.replace(/\D/g, "").slice(0, 2))}
          onBlur={done}
          onKeyDown={(e) => (e.key === "Enter" ? done() : e.key === "Escape" ? setTyped(null) : undefined)}
          className="h-7 w-12 bg-transparent text-center text-control font-semibold tabular-nums outline-none placeholder:text-ink-3"
        />
      )}
      <button type="button" aria-label={`More ${label}`} disabled={value >= max} onClick={() => onSet(value + 1)} className={NUDGE}>
        <Icon name="plus" size={14} strokeWidth={2} />
      </button>
    </span>
  );
}
