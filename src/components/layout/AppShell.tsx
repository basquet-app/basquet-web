import type { ReactNode } from "react";
import { NotificationsProvider } from "@/components/notifications/NotificationsProvider";
import { BalanceVisibilityProvider } from "@/components/wallet/BalanceVisibilityProvider";
import type { AppNotification } from "@/types/notification";
import type { Person } from "@/types/person";
import { SessionSync } from "@/components/session/SessionSync";
import { MobileTabBar } from "@/components/navigation/MobileTabBar";
import { Sidebar } from "@/components/navigation/Sidebar";
import { StockTicker } from "@/components/market/StockTicker";
import { AppFrame } from "./AppFrame";

type AppShellProps = {
  me: Person;
  signedIn: boolean;
  notifications: AppNotification[];
  children: ReactNode;
};

export function AppShell({ me, signedIn, notifications, children }: AppShellProps) {
  return (
    <>
      <SessionSync signedIn={signedIn} />
      <BalanceVisibilityProvider>
        <NotificationsProvider initial={notifications}>
          <AppFrame sidebar={<Sidebar me={me} signedIn={signedIn} />} tabBar={<MobileTabBar />} topBar={<StockTicker />}>
            {children}
          </AppFrame>
        </NotificationsProvider>
      </BalanceVisibilityProvider>
    </>
  );
}
