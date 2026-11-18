import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { ActivityPanel } from "@/features/portfolio/ActivityPanel";
import { ActivityTable } from "@/features/portfolio/ActivityTable";
import { getPortfolio } from "@/services/portfolio";
import { viewer } from "@/services/session";

export const metadata: Metadata = { title: "Activity" };

// Everything that moved your money: a table on desktop, the app's stacked list on phones. Portfolio shows the latest few.
export default async function ActivityPage() {
  await viewer();
  const portfolio = await getPortfolio();
  return (
    <>
      <TopBar title="Activity" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Activity" />
      <div className="w-full max-w-160 lg:hidden">
        <ActivityPanel items={portfolio.activity} showTitle={false} />
      </div>
      <div className="hidden w-full max-w-240 lg:block">
        <ActivityTable items={portfolio.activity} />
      </div>
    </>
  );
}
