"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { api } from "@/api/browser";
import { NotificationsContext } from "@/hooks/useNotifications";
import type { AppNotification } from "@/types/notification";

type NotificationsProviderProps = {
  initial: AppNotification[];
  children: ReactNode;
};

// Read marks show at once, then go to the server; a failure only means they come back unread next time.
const sendRead = (ids?: string[]) => api("/notifications/read", { method: "POST", body: ids ? { ids } : {} }).catch(() => undefined);

export function NotificationsProvider({ initial, children }: NotificationsProviderProps) {
  const [items, setItems] = useState(initial);
  const [from, setFrom] = useState(initial);
  // The shell stays mounted across pages, so take the server's list again whenever it sends a new one (after signing in, or a
  // refresh); otherwise a list that was empty when the app first loaded stays empty until a full reload.
  if (from !== initial) {
    setFrom(initial);
    setItems(initial);
  }
  const markRead = useCallback((id: string) => {
    setItems((list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n)));
    sendRead([id]);
  }, []);
  const markAllRead = useCallback(() => {
    setItems((list) => list.map((n) => ({ ...n, unread: false })));
    sendRead();
  }, []);
  const value = useMemo(
    () => ({ items, unreadCount: items.filter((n) => n.unread).length, markRead, markAllRead }),
    [items, markRead, markAllRead],
  );
  return <NotificationsContext.Provider value={value}>{children}</NotificationsContext.Provider>;
}
