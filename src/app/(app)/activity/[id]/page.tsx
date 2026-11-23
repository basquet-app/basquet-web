import type { Metadata } from "next";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BackLink } from "@/components/navigation/BackLink";
import { TopBar } from "@/components/navigation/TopBar";
import { ActivityDetail } from "@/features/activity/ActivityDetail";
import { getActivityDetail } from "@/services/activity";
import { viewer } from "@/services/session";

export const metadata: Metadata = { title: "Activity" };

const TITLES: Record<string, string> = { order: "Order", withdrawal: "Withdrawal", deposit: "Deposit", fee: "Creator fee" };

// One line of Activity in full: an order's stocks and prices, or a transfer's address and transaction.
export default async function ActivityDetailPage({ params }: PageProps<"/activity/[id]">) {
  await viewer();
  const data = await getActivityDetail((await params).id);
  return (
    <>
      <TopBar title={<BackLink href="/activity">Activity</BackLink>} />
      <AppBar left={<BackButton href="/activity" label="Back to activity" />} title={TITLES[data.type] ?? "Activity"} />
      <div className="w-full max-w-130 pb-8">
        <ActivityDetail data={data} />
      </div>
    </>
  );
}
