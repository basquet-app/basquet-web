"use client";

import { createContext, useContext } from "react";
import type { AppNotification } from "@/types/notification";

export type NotificationsState = {
  items: AppNotification[];
  unreadCount: number;
  markRead: (id: string) => void;
  markAllRead: () => void;
};

export const NotificationsContext = createContext<NotificationsState | null>(null);

export function useNotifications() {
  const state = useContext(NotificationsContext);
  if (!state) throw new Error("useNotifications must be used inside NotificationsProvider");
  return state;
}
