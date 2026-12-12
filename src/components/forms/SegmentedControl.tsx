"use client";

import type { KeyboardEvent } from "react";
import { useControllableState } from "@/hooks/useControllableState";
import { useTabIndicator } from "@/hooks/useTabIndicator";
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
  /** Show only each option's icon; the label stays for screen readers. */
  iconOnly?: boolean;
  /** White instead of lime for the selected option. */
  neutral?: boolean;
  /** Text tabs with a lime underline that slides to the selected one. */
  underline?: boolean;
  className?: string;
};

export function SegmentedControl({ label, options, value, defaultValue, onChange, block, iconOnly, neutral, underline, className }: SegmentedControlProps) {
  const opts = options.map((o) => (typeof o === "string" ? { value: o, label: o, tone: undefined, icon: undefined } : o));
  const [current, setCurrent] = useControllableState(value, defaultValue ?? opts[0]?.value ?? "", onChange);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const i = opts.findIndex((o) => o.value === current);
    const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = (i + step + opts.length) % opts.length;
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]')[next]?.focus();
    setCurrent(opts[next].value);
  }

  const index = Math.max(0, opts.findIndex((o) => o.value === current));
  const down = opts[index]?.tone === "down";
  const [tabsRef, slide] = useTabIndicator<HTMLDivElement>(current, Boolean(underline));

  return (
    <div ref={tabsRef} role="radiogroup" aria-label={label} onKeyDown={onKeyDown} className={cn(block ? "relative isolate flex gap-1 rounded-full bg-glass-2 p-1 shadow-hairline" : "inline-flex flex-wrap gap-0.5", underline && "relative", className)}>
      {underline ? <span aria-hidden className={cn("pointer-events-none absolute bottom-0 left-0 h-0.5 w-(--tab-w) translate-x-(--tab-x) rounded-full bg-lime", slide && "transition-[translate,width] duration-300 ease-out motion-reduce:transition-none")} /> : null}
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
            onClick={() => setCurrent(o.value)}
            className={cn(
              "h-9 rounded-full px-3.5 text-small tabular-nums focus-ring",
              PRESSABLE,
              on ? cn("font-semibold", onText) : "font-medium text-ink-2 hover:text-ink",
              o.icon && "inline-flex items-center justify-center gap-1.5",
              iconOnly && "w-10 px-0",
              block
                ? "flex-1 transition-colors"
                : underline
                  ? "transition-colors"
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
