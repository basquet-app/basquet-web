"use client";

import { cn } from "@/lib/cn";

type TextTabsProps<T extends string> = {
  label: string;
  tabs: readonly T[];
  value: T;
  onChange: (tab: T) => void;
};

// Plain text tabs: the active one is white and bold, the rest grey, with no pills or dots.
export function TextTabs<T extends string>({ label, tabs, value, onChange }: TextTabsProps<T>) {
  return (
    <div role="tablist" aria-label={label} className="flex items-center gap-4">
      {tabs.map((t) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={value === t}
          onClick={() => onChange(t)}
          className={cn("rounded-sm text-control capitalize transition-colors focus-ring", value === t ? "font-semibold text-ink" : "font-medium text-ink-3 hover:text-ink")}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
