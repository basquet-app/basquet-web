"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { useState } from "react";
import { TextButton } from "@/components/ui/TextButton";
import { EmptyState } from "@/components/data-display/EmptyState";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import { SectionHead } from "@/components/data-display/SectionHead";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { useNotifications } from "@/hooks/useNotifications";

const GROUPS = [
  { key: "today", label: "Today" },
  { key: "earlier", label: "Earlier" },
] as const;

export function NotificationsList() {
  const { items, unreadCount, markRead, markAllRead } = useNotifications();
  const [filter, setFilter] = useState("All");
  const visible = filter === "Unread" ? items.filter((n) => n.unread) : items;
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl label="Show" options={["All", "Unread"]} value={filter} onChange={setFilter} />
        <div className="flex items-center gap-3">
          <TextButton onClick={markAllRead} disabled={!unreadCount}>
            Mark all read
          </TextButton>
          <Link href="/settings" aria-label="Notification settings" className="grid place-items-center rounded-sm text-ink-2 transition-colors hover:text-ink focus-ring">
            <Icon name="sliders" size={20} />
          </Link>
        </div>
      </div>
      {visible.length ? (
        // Open groups like the rest of the app: a heading, then rows, with room between groups.
        <div className="flex flex-col gap-10">
          {GROUPS.map((group) => {
            const list = visible.filter((n) => n.when === group.key);
            return list.length ? (
              <section key={group.key} className="flex flex-col gap-3">
                <SectionHead title={group.label} />
                <div className="-mx-3 flex flex-col gap-1">
                  {list.map((n) => (
                    <NotificationItem key={n.id} notification={n} onOpen={() => markRead(n.id)} />
                  ))}
                </div>
              </section>
            ) : null;
          })}
        </div>
      ) : (
        <div className="py-14">
          <EmptyState kind="ok" icon="check" title="You’re all caught up" description="New gifts, buys and price moves will show up here." />
        </div>
      )}
    </div>
  );
}
