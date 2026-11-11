import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { MyPostsProvider } from "@/features/feed/MyPostsProvider";
import { GiftModalProvider } from "@/features/gifts/GiftModalProvider";
import { BuyModalProvider } from "@/features/trading/BuyModalProvider";
import { listBaskets } from "@/services/catalog";
import { listNotifications } from "@/services/notifications";
import { getPortfolio } from "@/services/portfolio";
import { getCurrentUser, getMe } from "@/services/session";

// Everything the shell and its modals need, for you or for a signed-out visitor.
export async function AppSession({ children }: { children: ReactNode }) {
  const me = await getMe();
  if (me && !me.handle) redirect("/welcome");
  const [person, notifications, baskets, portfolio] = await Promise.all([getCurrentUser(), listNotifications(), listBaskets(), getPortfolio()]);
  return (
    <MyPostsProvider me={person} baskets={baskets}>
      <GiftModalProvider baskets={baskets}>
        <BuyModalProvider baskets={baskets} balance={portfolio.balance}>
          <AppShell me={person} signedIn={me !== null} notifications={notifications}>
            {children}
          </AppShell>
        </BuyModalProvider>
      </GiftModalProvider>
    </MyPostsProvider>
  );
}
