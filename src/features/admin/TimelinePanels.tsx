import { Panel } from "@/components/data-display/Panel";
import { TextLink } from "@/components/ui/TextLink";
import { getTimeline, getTrace } from "@/services/admin";
import { timelineHref } from "./timeline-rows";
import { TimelineList } from "./TimelineList";

// Matches the backend's page size: a shorter page means there's nothing older.
const PAGE = 100;

// Everything one person did and everything that happened to them, newest first, a page at a time.
export async function PersonTimeline({ handle, before }: { handle: string; before?: string }) {
  const page = await getTimeline(handle, before);
  if (!page) return <p className="text-small text-ink-3">No one with that handle.</p>;
  const older = page.next && page.timeline.length >= PAGE ? page.next : null;
  return (
    <Panel
      title={`@${handle}`}
      count={page.timeline.length}
      action={before ? <TextLink href={timelineHref({ handle })}>Newest</TextLink> : null}
    >
      <TimelineList rows={page.timeline} handle={handle} />
      {older ? (
        <div className="mt-4 flex justify-end">
          <TextLink href={timelineHref({ handle, before: older })}>Older</TextLink>
        </div>
      ) : null}
    </Panel>
  );
}

// One request first, then everything it set off in the API and the worker, oldest first.
export async function RequestTrace({ requestId, handle }: { requestId: string; handle?: string }) {
  const trace = await getTrace(requestId);
  return (
    <Panel title="Request" action={handle ? <TextLink href={timelineHref({ handle })}>{`Back to @${handle}`}</TextLink> : null}>
      <p className="mb-2 truncate text-caption text-ink-3">{requestId}</p>
      <TimelineList rows={trace} linkRequests={false} />
    </Panel>
  );
}
