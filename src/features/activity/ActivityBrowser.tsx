"use client";

import { useMemo, useState } from "react";
import { ActivityPanel } from "@/features/portfolio/ActivityPanel";
import { ActivityTable } from "@/features/portfolio/ActivityTable";
import { matchesFilter, type ActivityFilter } from "@/lib/activity-groups";
import type { ActivityItem } from "@/types/portfolio";
import { ActivityFilters } from "./ActivityFilters";

// The Activity page: filter chips over rows grouped by day, a table on desktop and the stacked list on phones.
export function ActivityBrowser({ items }: { items: ActivityItem[] }) {
  const [filter, setFilter] = useState<ActivityFilter>("All");
  const shown = useMemo(() => items.filter((i) => matchesFilter(i, filter)), [items, filter]);
  return (
    <div className="flex w-full flex-col gap-5">
      {items.length ? <ActivityFilters value={filter} onChange={setFilter} /> : null}
      {items.length && !shown.length ? (
        <p className="pt-6 text-center text-control text-ink-2">No {filter.toLowerCase()} yet.</p>
      ) : (
        <>
          <div className="w-full max-w-160 lg:hidden">
            <ActivityPanel items={shown} showTitle={false} grouped />
          </div>
          <div className="hidden w-full max-w-240 lg:block">
            <ActivityTable items={shown} />
          </div>
        </>
      )}
    </div>
  );
}
