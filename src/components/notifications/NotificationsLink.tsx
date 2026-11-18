"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { UnreadBadge } from "./UnreadBadge";
import { useNotifications } from "@/hooks/useNotifications";
import { useSignedIn } from "@/hooks/useSignedIn";

// Phone header bell: goes straight to the Notifications page (desktop opens a popover instead).
export function NotificationsLink() {
  const { unreadCount } = useNotifications();
  // Guests have no notifications, so no bell.
  if (!useSignedIn()) return null;
  return (
    <div className="relative">
      <ButtonLink href="/notifications" variant="tertiary" size="sm" icon="bell" aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"} />
      <UnreadBadge count={unreadCount} />
    </div>
  );
}
