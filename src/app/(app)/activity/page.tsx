import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { ActivityPanel } from "@/features/portfolio/ActivityPanel";
import { getPortfolio } from "@/services/portfolio";
import { requireMe } from "@/services/session";

export const metadata: Metadata = { title: "Activity" };

// Everything that moved your money, opened from the phone Menu (desktop shows it beside Portfolio).
export default async function ActivityPage() {
  await requireMe();
  const portfolio = await getPortfolio();
  return (
    <>
      <TopBar title="Activity" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Activity" />
      <div className="w-full max-w-160">
        <ActivityPanel items={portfolio.activity} showTitle={false} />
      </div>
    </>
  );
}
