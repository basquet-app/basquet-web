"use client";

import { SectionHead } from "@/components/data-display/SectionHead";
import { Switch } from "@/components/ui/Switch";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import { NOTIFICATION_PREFS } from "@/constants/notification-prefs";
import { useNotificationPrefs, type NotificationSettingsOf } from "@/hooks/useNotificationPrefs";
import { cn } from "@/lib/cn";

// Side column on Notifications: quick switches for what you hear about, next to the alerts themselves.
export function NotifyMeAbout({ prefs }: { prefs: NotificationSettingsOf }) {
  const { values, set } = useNotificationPrefs(prefs);
  return (
    <section className="flex flex-col gap-4">
      <SectionHead size="sm" title="Notify me about" action={<ButtonLink href="/settings" variant="ghost" size="sm" icon="sliders" aria-label="All notification settings" className="-my-2 -mr-2" />} />
      <ul className="flex flex-col gap-4">
        {NOTIFICATION_PREFS.map((p) => (
          <li key={p.key} className="flex items-center gap-3">
            {/* Same tinted chips as the notifications list, so each switch reads as its kind of alert. */}
            <span className={cn("grid size-9 flex-none place-items-center rounded-full", ICON_TONES[p.icon] ?? NEUTRAL_TONE)}>
              <Glyph icon={p.icon} size={18} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-control font-medium">{p.title}</span>
              <span className="block truncate text-small text-ink-2">{p.short}</span>
            </span>
            <Switch size="sm" quiet label={p.title} checked={values[p.key]} onChange={(on) => set(p.key, on)} />
          </li>
        ))}
      </ul>
    </section>
  );
}
