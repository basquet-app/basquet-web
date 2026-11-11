import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { NotificationsList } from "@/features/notifications/NotificationsList";
import { NotifyMeAbout } from "@/features/notifications/NotifyMeAbout";
import { requireMe } from "@/services/session";

export const metadata: Metadata = { title: "Notifications" };

export default async function NotificationsPage() {
  const me = await requireMe();
  return (
    <>
      <TopBar title="Notifications" />
      <AppBar left={<BackButton href="/" />} title="Notifications" />
      <TwoColumn airy mobileRail="hidden" main={<NotificationsList />} rail={<NotifyMeAbout alerts={me.alerts} />} />
    </>
  );
}
