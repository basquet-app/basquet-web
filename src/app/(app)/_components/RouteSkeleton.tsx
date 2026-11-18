"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { MobileTabBar } from "@/components/navigation/MobileTabBar";
import { findSettingsSection } from "@/constants/settings";
import { AskSkeleton } from "@/features/ask/AskSkeleton";
import { BasketsSkeleton } from "@/features/baskets/BasketsSkeleton";
import { BasketViewSkeleton } from "@/features/baskets/BasketViewSkeleton";
import { FeedSkeleton } from "@/features/feed/FeedSkeleton";
import { PostPageSkeleton } from "@/features/feed/PostPageSkeleton";
import { GiftsSkeleton } from "@/features/gifts/GiftsSkeleton";
import { HomeSkeleton } from "@/features/home/HomeSkeleton";
import { LeaderboardSkeleton } from "@/features/leaderboard/LeaderboardSkeleton";
import { NotificationsSkeleton } from "@/features/notifications/NotificationsSkeleton";
import { PersonSkeleton } from "@/features/people/PersonSkeleton";
import { ActivitySkeleton } from "@/features/portfolio/ActivitySkeleton";
import { PortfolioSkeleton } from "@/features/portfolio/PortfolioSkeleton";
import { MenuSkeleton } from "@/features/settings/MenuSkeleton";
import { SettingsSkeleton } from "@/features/settings/SettingsSkeleton";
import { StockViewSkeleton } from "@/features/stocks/StockViewSkeleton";

const ROUTES: [RegExp, (path: string) => ReactNode][] = [
  [/^\/$/, () => <HomeSkeleton />],
  [/^\/baskets$/, () => <BasketsSkeleton />],
  [/^\/baskets\/[^/]+$/, () => <BasketViewSkeleton />],
  [/^\/portfolio$/, () => <PortfolioSkeleton />],
  [/^\/activity$/, () => <ActivitySkeleton />],
  [/^\/feed$/, () => <FeedSkeleton />],
  [/^\/notifications$/, () => <NotificationsSkeleton />],
  [/^\/gifts$/, () => <GiftsSkeleton />],
  [/^\/people\/[^/]+$/, () => <PersonSkeleton />],
  [/^\/leaderboard$/, () => <LeaderboardSkeleton />],
  [/^\/settings$/, () => <SettingsSkeleton />],
  [/^\/settings\/[^/]+$/, (path) => <SettingsSkeleton section={findSettingsSection(path.split("/")[2] ?? "")} />],
  [/^\/menu$/, () => <MenuSkeleton />],
  [/^\/ask$/, () => <AskSkeleton />],
  [/^\/stocks\/[^/]+$/, () => <StockViewSkeleton />],
  [/^\/p\/[^/]+$/, () => <PostPageSkeleton />],
];

// The skeleton of the page being opened, picked by its path, while the session loads; the tab bar is real since it needs no data.
export function RouteSkeleton() {
  const path = usePathname();
  const match = ROUTES.find(([pattern]) => pattern.test(path));
  return (
    <>
      {match ? match[1](path) : <PageSkeleton />}
      <MobileTabBar />
    </>
  );
}
