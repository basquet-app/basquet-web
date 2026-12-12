"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/constants/icons";
import { useAuth } from "@/hooks/useAuth";
import { cn } from "@/lib/cn";

export type SettingsSectionTab = {
  key: string;
  label: string;
  icon: IconName;
  content: ReactNode;
};

type SettingsTabsProps = {
  sections: SettingsSectionTab[];
  /** Section to open first, e.g. when arriving from a phone Menu row. */
  initial?: string;
  /** The scrolling tab row on phones; off on a single-section screen opened from the Menu. */
  phoneTabs?: boolean;
};

const TAB = "flex h-10 items-center gap-3 rounded-sm px-3 text-left text-control transition-colors focus-ring";

// Vertical tabs with sign-out pinned to the bottom on desktop, a scrolling tab row on phones; one section shows at a time.
export function SettingsTabs({ sections, initial, phoneTabs = true }: SettingsTabsProps) {
  const [active, setActive] = useState(initial ?? sections[0]?.key ?? "");
  const { logout } = useAuth();
  const current = sections.find((s) => s.key === active) ?? sections[0];
  return (
    <div className="grid items-start gap-6 lg:grid-cols-settings lg:gap-x-14">
      <nav aria-label="Settings sections" className="hidden flex-col gap-1 lg:sticky lg:top-34 lg:flex lg:h-settings-nav">
        {sections.map((s) => {
          const on = s.key === current?.key;
          return (
            <button key={s.key} type="button" aria-current={on ? "page" : undefined} onClick={() => setActive(s.key)} className={cn(TAB, on ? "font-semibold text-ink" : "font-medium text-ink-2 hover:text-ink")}>
              <Icon name={s.icon} size={18} className={on ? "text-lime" : undefined} />
              {s.label}
            </button>
          );
        })}
        <button type="button" onClick={() => logout()} className={cn(TAB, "mt-auto font-medium text-down hover:opacity-80")}>
          <Icon name="log-out" size={18} />
          Sign out
        </button>
      </nav>
      <SegmentedControl
        label="Settings sections"
        options={sections.map((s) => ({ value: s.key, label: s.label }))}
        value={current?.key}
        onChange={setActive}
        className={cn("-mx-4 flex-nowrap overflow-x-auto px-4 lg:hidden", !phoneTabs && "hidden")}
      />
      <div className={cn("min-w-0 max-w-160", !phoneTabs && "max-lg:hide-lead-heading")}>{current?.content}</div>
    </div>
  );
}
