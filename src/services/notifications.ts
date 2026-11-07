import { NOTIFICATIONS } from "@/data/notifications";
import type { AppNotification } from "@/types/notification";

export async function listNotifications(): Promise<AppNotification[]> {
  return NOTIFICATIONS;
}
