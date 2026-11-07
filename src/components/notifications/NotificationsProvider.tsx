"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { NotificationsContext } from "@/hooks/useNotifications";
import type { AppNotification } from "@/types/notification";

type NotificationsProviderProps = {
  initial: AppNotification[];
  children: ReactNode;
};

export function NotificationsProvider({ initial, children }: NotificationsProviderProps) {
  const [items, setItems] = useState(initial);
  const markRead = useCallback((id: string) => setItems((list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n))), []);
  const markAllRead = useCallback(() => setItems((list) => list.map((n) => ({ ...n, unread: false }))), []);
  const value = useMemo(
    () => ({ items, unreadCount: items.filter((n) => n.unread).length, markRead, markAllRead }),
    [items, markRead, markAllRead],
  );
  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}
