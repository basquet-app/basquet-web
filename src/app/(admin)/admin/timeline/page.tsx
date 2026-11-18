import { AdminFrame } from "@/features/admin/AdminFrame";
import { PersonTimeline, RequestTrace } from "@/features/admin/TimelinePanels";
import { TimelineSearch } from "@/features/admin/TimelineSearch";
import { ensureAdmin } from "@/services/admin";

const one = (value: string | string[] | undefined) => (typeof value === "string" && value.trim() ? value.trim() : undefined);

// One person's activity by handle (?handle=, paged with ?before=), or one request followed end to end (?request=).
export default async function AdminTimelinePage({ searchParams }: PageProps<"/admin/timeline">) {
  const params = await searchParams;
  const handle = one(params.handle)?.replace(/^@/, "");
  const before = one(params.before);
  const requestId = one(params.request);
  if (!handle && !requestId) await ensureAdmin();
  return (
    <AdminFrame title="Timeline" grid={false}>
      <TimelineSearch handle={handle} />
      {requestId ? <RequestTrace requestId={requestId} handle={handle} /> : handle ? <PersonTimeline handle={handle} before={before} /> : null}
    </AdminFrame>
  );
}
