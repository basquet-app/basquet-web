import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { NotificationsList } from "@/features/notifications/NotificationsList";
import { NotifyMeAbout } from "@/features/notifications/NotifyMeAbout";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <>
      <TopBar title="Notifications" />
      <AppBar left={<BackButton href="/" />} title="Notifications" />
      <TwoColumn railWidth="xs" airy mobileRail="hidden" main={<NotificationsList />} rail={<NotifyMeAbout />} />
    </>
  );
}
