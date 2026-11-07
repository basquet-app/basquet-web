import { AppShell } from "@/components/layout/AppShell";
import { GiftModalProvider } from "@/features/gifts/GiftModalProvider";
import { listBaskets } from "@/services/catalog";
import { listNotifications } from "@/services/notifications";
import { getCurrentUser } from "@/services/session";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const [me, notifications, baskets] = await Promise.all([getCurrentUser(), listNotifications(), listBaskets()]);
  return (
    <GiftModalProvider baskets={baskets}>
      <AppShell me={me} notifications={notifications}>
        {children}
      </AppShell>
    </GiftModalProvider>
  );
}
