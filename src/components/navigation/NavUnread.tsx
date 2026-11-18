"use client";

import { UnreadBadge } from "@/components/notifications/UnreadBadge";
import { useNotifications } from "@/hooks/useNotifications";

// The unread count on the Notifications tab, now that it's a tab like the app: a corner badge on the phone tab bar, a count at the
// end of the sidebar link.
export function NavUnread({ inline = false }: { inline?: boolean }) {
  const { unreadCount } = useNotifications();
  if (!unreadCount) return null;
  if (!inline) return <UnreadBadge count={unreadCount} />;
  return (
    <span aria-label={`${unreadCount} unread`} className="ml-auto grid h-5 min-w-5 place-items-center rounded-full bg-lime px-1.5 text-tiny font-bold text-on-lime">
      {unreadCount}
    </span>
  );
}
