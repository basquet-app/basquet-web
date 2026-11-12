"use client";

import { SectionHead } from "@/components/data-display/SectionHead";
import { Switch } from "@/components/ui/Switch";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Glyph } from "@/components/ui/Glyph";
import { ICON_TONES, NEUTRAL_TONE } from "@/constants/icon-tones";
import { PRICE_ALERTS } from "@/constants/notification-prefs";
import { usePriceAlerts } from "@/hooks/usePriceAlerts";
import { cn } from "@/lib/cn";

// Side column on Notifications: the price-alert switch, next to the alerts themselves.
export function NotifyMeAbout({ alerts }: { alerts: boolean }) {
  const { on, set } = usePriceAlerts(alerts);
  return (
    <section className="flex flex-col gap-4">
      <SectionHead size="sm" title="Notify me about" action={<ButtonLink href="/settings" variant="ghost" size="sm" icon="sliders" aria-label="All notification settings" className="-my-2 -mr-2" />} />
      <div className="flex items-center gap-3">
        {/* Same tinted chip as the notifications list, so the switch reads as its kind of alert. */}
        <span className={cn("grid size-9 flex-none place-items-center rounded-full", ICON_TONES[PRICE_ALERTS.icon] ?? NEUTRAL_TONE)}>
          <Glyph icon={PRICE_ALERTS.icon} size={18} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-control font-medium">{PRICE_ALERTS.title}</span>
          <span className="block truncate text-small text-ink-2">{PRICE_ALERTS.short}</span>
        </span>
        <Switch size="sm" quiet label={PRICE_ALERTS.title} checked={on} onChange={set} />
      </div>
    </section>
  );
}
