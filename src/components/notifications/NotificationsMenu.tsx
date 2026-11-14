"use client";

import { EmptyNote } from "@/components/data-display/EmptyNote";
import { TextButton } from "@/components/ui/TextButton";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import { useDismissable } from "@/hooks/useDismissable";
import { useNotifications } from "@/hooks/useNotifications";
import { useSignedIn } from "@/hooks/useSignedIn";
import { UnreadBadge } from "./UnreadBadge";
import { cn } from "@/lib/cn";

const PREVIEW_COUNT = 5;

type NotificationsMenuProps = {
  size?: "sm" | "md";
  className?: string;
};

export function NotificationsMenu({ size = "md", className }: NotificationsMenuProps) {
  const { open, setOpen, ref } = useDismissable<HTMLDivElement>();
  const { items, unreadCount, markRead, markAllRead } = useNotifications();
  const signedIn = useSignedIn();
  // Guests have no notifications, so no bell.
  if (!signedIn) return null;
  const label = unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications";
  return (
    <div ref={ref} className={cn("relative", className)}>
      <Button variant="tertiary" size={size} icon="bell" aria-label={label} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(!open)} />
      <UnreadBadge count={unreadCount} />
      {open ? (
        <div role="dialog" aria-label="Notifications" className="surface-popover glass-rim fixed inset-x-4 top-18 z-40 flex flex-col rounded-lg p-2 sm:absolute sm:inset-x-auto sm:top-14 sm:right-0 sm:w-100">
          <div className="flex items-center justify-between gap-3 px-3 pt-2 pb-1">
            <h2 className="text-section">Notifications</h2>
            <TextButton onClick={markAllRead} disabled={!unreadCount}>
              Mark all read
            </TextButton>
          </div>
          <div className="flex max-h-popover flex-col overflow-y-auto">
            {items.length ? null : <EmptyNote bare className="px-3 py-4" icon="bell" title="No notifications yet" description="Gifts, buys and big price moves will show up here." />}
            {items.slice(0, PREVIEW_COUNT).map((n) => (
              <NotificationItem key={n.id} notification={n} onOpen={() => { markRead(n.id); setOpen(false); }} />
            ))}
          </div>
          <div className="border-t border-line px-3 pt-3 pb-2 text-center">
            <TextLink href="/notifications" onClick={() => setOpen(false)}>See all notifications</TextLink>
          </div>
        </div>
      ) : null}
    </div>
  );
}
