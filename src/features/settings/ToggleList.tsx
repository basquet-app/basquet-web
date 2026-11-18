"use client";

import { Switch } from "@/components/ui/Switch";
import type { IconName } from "@/constants/icons";
import { SettingsRow } from "./SettingsRow";

export type ToggleItem = {
  key: string;
  icon: IconName;
  title: string;
  detail: string;
  /** Where the switch starts when nothing is saved for it. */
  on?: boolean;
};

type ToggleListProps = {
  items: ToggleItem[];
  values: Record<string, boolean>;
  onChange: (key: string, on: boolean) => void;
};

// Rows of on/off settings; the parent decides what each switch saves.
export function ToggleList({ items, values, onChange }: ToggleListProps) {
  return (
    <ul className="flex flex-col">
      {items.map((i) => (
        <SettingsRow
          key={i.key}
          icon={i.icon}
          title={i.title}
          detail={i.detail}
          end={<Switch label={i.title} checked={!!values[i.key]} onChange={(on) => onChange(i.key, on)} />}
        />
      ))}
    </ul>
  );
}
