import { orFallback } from "@/api/client";
import { serverApi, sessionToken } from "@/api/server";
import { toNotification } from "@/api/social-mappers";
import type { NotificationDto } from "@/api/types";
import type { AppNotification } from "@/types/notification";

export async function listNotifications(): Promise<AppNotification[]> {
  if (!(await sessionToken())) return [];
  return (await orFallback(serverApi<{ notifications: NotificationDto[] }>("/notifications"), { notifications: [] })).notifications.map(toNotification);
}
