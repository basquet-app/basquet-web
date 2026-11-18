import { TextLink } from "@/components/ui/TextLink";
import type { TimelineRow } from "@/types/admin";
import { Rows } from "./Rows";
import { isFailure, logTime, rowContext, rowOutcome, rowTitle, timelineHref } from "./timeline-rows";

type TimelineListProps = { rows: TimelineRow[]; handle?: string; linkRequests?: boolean };

// Timeline or trace lines, each with its time and context, and a link to follow its request end to end.
export function TimelineList({ rows, handle, linkRequests = true }: TimelineListProps) {
  return (
    <Rows
      empty="Nothing logged yet."
      rows={rows.map((row) => ({
        label: rowTitle(row),
        detail: (
          <>
            {[logTime(row.at), ...rowContext(row)].join(" · ")}
            {linkRequests && row.requestId ? (
              <>
                {" · "}
                <TextLink href={timelineHref({ handle, request: row.requestId })} className="text-caption">
                  {row.requestId.slice(0, 8)}
                </TextLink>
              </>
            ) : null}
          </>
        ),
        value: rowOutcome(row),
        tone: isFailure(row) ? "down" : undefined,
      }))}
    />
  );
}
