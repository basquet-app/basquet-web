import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { hasRenewableSession } from "@/api/server";
import { CurrentUserProvider } from "@/components/session/CurrentUserProvider";
import { SessionRestore } from "@/components/session/SessionRestore";
import { LivePricesProvider } from "@/components/session/LivePricesProvider";
import { SavedProvider } from "@/components/session/SavedProvider";
import { SignInModalProvider } from "@/features/auth/SignInModalProvider";
import { MyPostsProvider } from "@/features/feed/MyPostsProvider";
import { GiftModalProvider } from "@/features/gifts/GiftModalProvider";
import { BuyModalProvider } from "@/features/trading/BuyModalProvider";
import { TradingGateProvider } from "@/features/trading/TradingGateProvider";
import { listBookmarkIds } from "@/services/bookmarks";
import { listBaskets } from "@/services/catalog";
import { listNotifications } from "@/services/notifications";
import { getCurrentUser, getMe } from "@/services/session";
import { listFollowing } from "@/services/social";
import { ShellFallback } from "./ShellFallback";

// Everything the shell and its modals need, for you or for a signed-out visitor.
export async function AppSession({ children }: { children: ReactNode }) {
  // All at once: none of these needs another's answer, so the page waits for the slowest one, not for each in turn.
  const [me, person, notifications, baskets, following, bookmarks, renewable] = await Promise.all([getMe(), getCurrentUser(), listNotifications(), listBaskets(), listFollowing(), listBookmarkIds(), hasRenewableSession()]);
  if (me && !me.handle) redirect("/welcome");
  const session = { signedIn: me !== null, eligible: me?.eligible, tradingOn: me?.tradingOn, wallet: me?.walletAddress };
  return (
    <SessionRestore restoring={!me && renewable} fallback={<ShellFallback />}>
    <CurrentUserProvider me={person} session={session}>
      <SignInModalProvider>
      <SavedProvider following={following.map((p) => p.handle)} bookmarks={bookmarks} signedIn={session.signedIn}>
        <TradingGateProvider>
        <MyPostsProvider me={person} baskets={baskets}>
          <GiftModalProvider baskets={baskets}>
            <BuyModalProvider baskets={baskets} balance={me?.cash ?? 0}>
              <LivePricesProvider>
                <AppShell me={person} signedIn={session.signedIn} notifications={notifications}>
                  {children}
                </AppShell>
              </LivePricesProvider>
            </BuyModalProvider>
          </GiftModalProvider>
        </MyPostsProvider>
        </TradingGateProvider>
      </SavedProvider>
      </SignInModalProvider>
    </CurrentUserProvider>
    </SessionRestore>
  );
}
