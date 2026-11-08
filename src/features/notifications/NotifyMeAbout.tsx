"use client";

import { useState } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Switch } from "@/components/ui/Switch";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";

// Side column on Notifications: quick switches for what you hear about, next to the alerts themselves.
export function NotifyMeAbout() {
  const [values, setValues] = useState(() => Object.fromEntries(NOTIFICATION_PREFS.map((p) => [p.key, p.on])));
  return (
    <section className="flex flex-col gap-4">
      <SectionHead size="sm" title="Notify me about" action={<ButtonLink href="/settings" variant="ghost" size="sm" icon="settings" aria-label="All notification settings" className="-my-2 -mr-2" />} />
      <ul className="flex flex-col gap-4">
        {NOTIFICATION_PREFS.map((p) => (
          <li key={p.key} className="flex items-center justify-between gap-4">
            <span className="min-w-0">
              <span className="block text-control font-medium">{p.title}</span>
              <span className="block truncate text-small text-ink-2">{p.short}</span>
            </span>
            <Switch size="sm" quiet label={p.title} checked={values[p.key]} onChange={(on) => setValues({ ...values, [p.key]: on })} />
          </li>
        ))}
      </ul>
    </section>
  );
}
