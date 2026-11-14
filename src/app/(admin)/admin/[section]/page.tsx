import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ADMIN_SECTIONS, adminTitle, type AdminSection } from "@/constants/admin-sections";
import { AdminFrame } from "@/features/admin/AdminFrame";
import { PosthogPanels, SentryPanel } from "@/features/admin/ExternalPanels";
import { MoneyPanels } from "@/features/admin/MoneyPanels";
import { PeoplePanels } from "@/features/admin/PeoplePanels";
import { toPeriod } from "@/features/admin/period";
import { ReportPanels } from "@/features/admin/ReportPanels";
import { SystemPanels } from "@/features/admin/SystemPanels";
import { WithdrawalPanels } from "@/features/admin/WithdrawalPanels";
import { getAdminOverview } from "@/services/admin";
import type { AdminOverview } from "@/types/admin";

const PANELS: Record<AdminSection, (data: AdminOverview) => ReactNode> = {
  money: (data) => (
    <>
      <MoneyPanels data={data} />
      <WithdrawalPanels data={data} />
    </>
  ),
  reports: (data) => <ReportPanels reports={data.reports} />,
  people: (data) => <PeoplePanels data={data} />,
  errors: (data) => <SentryPanel sentry={data.sentry} />,
  usage: (data) => <PosthogPanels posthog={data.posthog} />,
  system: (data) => <SystemPanels data={data} />,
};

const isSection = (value: string): value is AdminSection => (ADMIN_SECTIONS as string[]).includes(value);

// One part of the admin dashboard per page, picked from the sidebar.
export default async function AdminSectionPage({ params, searchParams }: PageProps<"/admin/[section]">) {
  const { section } = await params;
  if (!isSection(section)) notFound();
  const data = await getAdminOverview(toPeriod((await searchParams).period));
  return (
    <AdminFrame title={adminTitle(`/admin/${section}`)} data={data}>
      {PANELS[section](data)}
    </AdminFrame>
  );
}
