import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { NotificationsList } from "@/features/notifications/NotificationsList";

export const metadata: Metadata = { title: "Notifications" };

export default function NotificationsPage() {
  return (
    <>
      <TopBar title="Notifications" />
      <AppBar left={<BackButton href="/" />} title="Notifications" />
      <div className="w-full max-w-200">
        <NotificationsList />
      </div>
    </>
  );
}
