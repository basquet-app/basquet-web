"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Switch } from "@/components/ui/Switch";
import { cn } from "@/lib/cn";
import { timeAgo } from "@/lib/time-ago";
import { ADMIN_PERIODS, type AdminPeriod } from "@/types/admin";
import { PERIOD_TABS } from "./period";

const EVERY_MS = 60_000;

// Pick the period the numbers cover, and keep the page fresh: while the switch is on and the tab is visible, it reloads its data every minute.
export function AdminToolbar({ period, generatedAt }: { period: AdminPeriod; generatedAt: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const [live, setLive] = useState(true);

  useEffect(() => {
    if (!live) return;
    const timer = setInterval(() => {
      if (document.visibilityState === "visible") router.refresh();
    }, EVERY_MS);
    return () => clearInterval(timer);
  }, [live, router]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <nav aria-label="Period" className="flex items-center gap-4">
        {ADMIN_PERIODS.map((p) => (
          <Link
            key={p}
            href={p === "1d" ? pathname : `${pathname}?period=${p}`}
            aria-current={p === period ? "page" : undefined}
            className={cn("rounded-sm text-control transition-colors focus-ring", p === period ? "font-semibold text-ink" : "font-medium text-ink-3 hover:text-ink")}
          >
            {PERIOD_TABS[p]}
          </Link>
        ))}
      </nav>
      <div className="flex items-center gap-3 text-small text-ink-3">
        <span suppressHydrationWarning>Updated {timeAgo(generatedAt)}</span>
        <span className="text-ink-2">Auto-refresh</span>
        <Switch label="Auto-refresh every minute" checked={live} onChange={setLive} />
      </div>
    </div>
  );
}
