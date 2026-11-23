import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { ActivityBrowser } from "@/features/activity/ActivityBrowser";
import { getPortfolio } from "@/services/portfolio";
import { viewer } from "@/services/session";

export const metadata: Metadata = { title: "Activity" };

// Everything that moved your money, filterable and by day: a table on desktop, the app's stacked list on phones. Portfolio shows the latest few.
export default async function ActivityPage() {
  await viewer();
  const portfolio = await getPortfolio();
  return (
    <>
      <TopBar title="Activity" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Activity" />
      <ActivityBrowser items={portfolio.activity} />
    </>
  );
}
