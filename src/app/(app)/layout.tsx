import { AppShell } from "@/components/layout/AppShell";
import { MyPostsProvider } from "@/features/feed/MyPostsProvider";
import { GiftModalProvider } from "@/features/gifts/GiftModalProvider";
import { BuyModalProvider } from "@/features/trading/BuyModalProvider";
import { getPortfolio } from "@/services/portfolio";
import { listBaskets } from "@/services/catalog";
import { listNotifications } from "@/services/notifications";
import { getCurrentUser } from "@/services/session";

export default async function AppLayout({ children }: LayoutProps<"/">) {
  const [me, notifications, baskets, portfolio] = await Promise.all([getCurrentUser(), listNotifications(), listBaskets(), getPortfolio()]);
  return (
    <MyPostsProvider me={me} baskets={baskets}>
      <GiftModalProvider baskets={baskets}>
        <BuyModalProvider baskets={baskets} balance={portfolio.balance}>
          <AppShell me={me} notifications={notifications}>
            {children}
          </AppShell>
        </BuyModalProvider>
      </GiftModalProvider>
    </MyPostsProvider>
  );
}
