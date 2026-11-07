"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/Switch";
import type { IconName } from "@/constants/icons";
import { SettingsRow } from "./SettingsRow";

export type ToggleItem = {
  key: string;
  icon: IconName;
  title: string;
  detail: string;
  on: boolean;
};

type ToggleListProps = {
  items: ToggleItem[];
};

// Rows of on/off settings; state is local until there's a backend.
export function ToggleList({ items }: ToggleListProps) {
  const [values, setValues] = useState(() => Object.fromEntries(items.map((i) => [i.key, i.on])));
  return (
    <ul className="flex flex-col">
      {items.map((i) => (
        <SettingsRow
          key={i.key}
          icon={i.icon}
          title={i.title}
          detail={i.detail}
          end={<Switch label={i.title} checked={values[i.key]} onChange={(on) => setValues({ ...values, [i.key]: on })} />}
        />
      ))}
    </ul>
  );
}
