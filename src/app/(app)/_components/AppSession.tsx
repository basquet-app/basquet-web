import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { CurrentUserProvider } from "@/components/session/CurrentUserProvider";
import { SavedProvider } from "@/components/session/SavedProvider";
import { MyPostsProvider } from "@/features/feed/MyPostsProvider";
import { GiftModalProvider } from "@/features/gifts/GiftModalProvider";
import { BuyModalProvider } from "@/features/trading/BuyModalProvider";
import { TradingGateProvider } from "@/features/trading/TradingGateProvider";
import { listBookmarkIds } from "@/services/bookmarks";
import { listBaskets } from "@/services/catalog";
import { listNotifications } from "@/services/notifications";
import { getCurrentUser, getMe } from "@/services/session";
import { listFollowing } from "@/services/social";

// Everything the shell and its modals need, for you or for a signed-out visitor.
export async function AppSession({ children }: { children: ReactNode }) {
  const me = await getMe();
  if (me && !me.handle) redirect("/welcome");
  const [person, notifications, baskets, following, bookmarks] = await Promise.all([getCurrentUser(), listNotifications(), listBaskets(), listFollowing(), listBookmarkIds()]);
  const session = { signedIn: me !== null, eligible: me?.eligible, tradingOn: me?.tradingOn, wallet: me?.walletAddress };
  return (
    <CurrentUserProvider me={person} session={session}>
      <SavedProvider following={following.map((p) => p.handle)} bookmarks={bookmarks} signedIn={session.signedIn}>
        <TradingGateProvider>
        <MyPostsProvider me={person} baskets={baskets}>
          <GiftModalProvider baskets={baskets} balance={me?.cash}>
            <BuyModalProvider baskets={baskets} balance={me?.cash ?? 0}>
              <AppShell me={person} signedIn={session.signedIn} notifications={notifications}>
                {children}
              </AppShell>
            </BuyModalProvider>
          </GiftModalProvider>
        </MyPostsProvider>
        </TradingGateProvider>
      </SavedProvider>
    </CurrentUserProvider>
  );
}
