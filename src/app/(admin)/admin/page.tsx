import { AdminFrame } from "@/features/admin/AdminFrame";
import { Headline } from "@/features/admin/Headline";
import { toPeriod } from "@/features/admin/period";
import { getAdminOverview } from "@/services/admin";

// The headline numbers; each part of the app has its own page in the sidebar. Only admins get past getAdminOverview.
export default async function AdminOverviewPage({ searchParams }: PageProps<"/admin">) {
  const data = await getAdminOverview(toPeriod((await searchParams).period));
  return (
    <AdminFrame title="Overview" data={data} grid={false}>
      <Headline data={data} />
    </AdminFrame>
  );
}
