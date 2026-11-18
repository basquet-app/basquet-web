"use client";

import type { KeyboardEvent } from "react";
import { useControllableState } from "@/hooks/useControllableState";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "@/components/ui/motion";

export type SegmentOption = string | { value: string; label: string; tone?: "down"; icon?: IconName };

type SegmentedControlProps = {
  label: string;
  options: SegmentOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  block?: boolean;
  /** Shown but not changeable, e.g. a setting that's coming soon. */
  disabled?: boolean;
  /** Show only each option's icon; the label stays for screen readers. */
  iconOnly?: boolean;
  /** White instead of lime for the selected option. */
  neutral?: boolean;
  className?: string;
};

export function SegmentedControl({ label, options, value, defaultValue, onChange, block, iconOnly, neutral, disabled, className }: SegmentedControlProps) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o, tone: undefined, icon: undefined } : o));
  const [current, setCurrent] = useControllableState(value, defaultValue ?? opts[0]?.value ?? "", onChange);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const i = opts.findIndex((o) => o.value === current);
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!step || disabled) return;
    event.preventDefault();
    setCurrent(opts[(i + step + opts.length) % opts.length].value);
  }

  const index = Math.max(0, opts.findIndex((o) => o.value === current));
  const down = opts[index]?.tone === "down";

  return (
    <div role="radiogroup" aria-label={label} aria-disabled={disabled || undefined} onKeyDown={onKeyDown} className={cn(disabled && "opacity-45", block ? "relative isolate flex gap-1 rounded-full bg-glass-2 p-1 shadow-hairline" : "inline-flex flex-wrap gap-0.5", className)}>
      {block ? <span aria-hidden className={cn("seg-thumb -z-10 rounded-full motion-reduce:transition-none", `seg-count-${opts.length}`, `seg-index-${index}`, down ? "bg-down" : neutral ? "bg-paper" : "bg-lime")} /> : null}
      {opts.map((o) => {
        const on = o.value === current;
        const onText = o.tone === "down" ? "text-on-down" : neutral ? "text-on-paper" : "text-on-lime";
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on ? 0 : -1}
            disabled={disabled}
            onClick={() => setCurrent(o.value)}
            className={cn(
              "h-9 rounded-full px-3.5 text-small tabular-nums focus-ring",
              PRESSABLE,
              on ? cn("font-semibold", onText) : "font-medium text-ink-2 hover:text-ink",
              o.icon && "inline-flex items-center justify-center gap-1.5",
              iconOnly && "w-10 px-0",
              block
                ? "flex-1 transition-colors"
                : on && (o.tone === "down" ? "bg-down" : neutral ? "bg-paper" : "bg-lime"),
            )}
          >
            {o.icon ? <Icon name={o.icon} size={16} /> : null}
            <span className={iconOnly ? "sr-only" : undefined}>{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}
