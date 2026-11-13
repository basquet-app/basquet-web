import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SectionHead } from "@/components/data-display/SectionHead";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBar } from "@/components/navigation/TopBar";
import { AdminToolbar } from "@/features/admin/AdminToolbar";
import { PosthogPanels, SentryPanel } from "@/features/admin/ExternalPanels";
import { Headline } from "@/features/admin/Headline";
import { MoneyPanels } from "@/features/admin/MoneyPanels";
import { PeoplePanels } from "@/features/admin/PeoplePanels";
import { toPeriod } from "@/features/admin/period";
import { ReportPanels } from "@/features/admin/ReportPanels";
import { SystemPanels } from "@/features/admin/SystemPanels";
import { WithdrawalPanels } from "@/features/admin/WithdrawalPanels";
import { getAdminOverview } from "@/services/admin";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
// Read per request for the signed-in admin, so it streams rather than promising an instant navigation.
export const instant = false;

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <SectionHead title={title} />
      <div className="grid gap-3 lg:grid-cols-2">{children}</div>
    </section>
  );
}

// The operator's dashboard: everything about the app on one page, read fresh on every load. Only admins get past getAdminOverview.
export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  const data = await getAdminOverview(toPeriod((await searchParams).period));
  return (
    <>
      <TopBar title="Admin" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Admin" />
      <div className="flex w-full flex-col gap-8">
        <AdminToolbar period={data.period} generatedAt={data.generatedAt} />
        <Headline data={data} />
        <Group title="Money and orders">
          <MoneyPanels data={data} />
          <WithdrawalPanels data={data} />
        </Group>
        <Group title="Reports">
          <ReportPanels reports={data.reports} />
        </Group>
        <Group title="People">
          <PeoplePanels data={data} />
        </Group>
        <Group title="Errors">
          <SentryPanel sentry={data.sentry} />
        </Group>
        <Group title="Usage">
          <PosthogPanels posthog={data.posthog} />
        </Group>
        <Group title="System">
          <SystemPanels data={data} />
        </Group>
      </div>
    </>
  );
}
