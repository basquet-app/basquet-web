"use client";

import { useState } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { Switch } from "@/components/ui/Switch";
import { TextLink } from "@/components/ui/TextLink";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";

// Side column on Notifications: quick switches for what you hear about, next to the alerts themselves.
export function NotifyMeAbout() {
  const [values, setValues] = useState(() => Object.fromEntries(NOTIFICATION_PREFS.map((p) => [p.key, p.on])));
  return (
    <section className="flex flex-col gap-4">
      <SectionHead size="sm" title="Notify me about" action={<TextLink href="/settings">All settings</TextLink>} />
      <ul className="flex flex-col gap-4">
        {NOTIFICATION_PREFS.map((p) => (
          <li key={p.key} className="flex items-center justify-between gap-4">
            <span className="min-w-0">
              <span className="block text-control font-semibold">{p.title}</span>
              <span className="block text-small text-ink-2">{p.detail}</span>
            </span>
            <Switch label={p.title} checked={values[p.key]} onChange={(on) => setValues({ ...values, [p.key]: on })} />
          </li>
        ))}
      </ul>
    </section>
  );
}
