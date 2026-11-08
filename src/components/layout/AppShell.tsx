import type { ReactNode } from "react";
import { NotificationsProvider } from "@/components/notifications/NotificationsProvider";
import { BalanceVisibilityProvider } from "@/components/wallet/BalanceVisibilityProvider";
import type { AppNotification } from "@/types/notification";
import type { Person } from "@/types/person";
import { CurrentUserProvider } from "@/components/session/CurrentUserProvider";
import { MobileTabBar } from "@/components/navigation/MobileTabBar";
import { Sidebar } from "@/components/navigation/Sidebar";

type AppShellProps = {
  me: Person;
  notifications: AppNotification[];
  children: ReactNode;
};

export function AppShell({ me, notifications, children }: AppShellProps) {
  return (
    <CurrentUserProvider me={me}>
      <BalanceVisibilityProvider>
        <NotificationsProvider initial={notifications}>
          <div className="relative isolate min-h-dvh lg:grid lg:grid-cols-app">
            <Sidebar me={me} />
            <main className="relative isolate mx-auto w-full max-w-160 min-w-0 overflow-x-clip px-4 pb-36 sm:px-6 lg:max-w-none lg:px-8 lg:pb-8">
              {children}
            </main>
            <MobileTabBar />
          </div>
        </NotificationsProvider>
      </BalanceVisibilityProvider>
    </CurrentUserProvider>
  );
}
