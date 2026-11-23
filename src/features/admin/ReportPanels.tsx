import { Panel } from "@/components/data-display/Panel";
import { TextLink } from "@/components/ui/TextLink";
import { timeAgo } from "@/lib/time-ago";
import type { AdminOverview } from "@/types/admin";
import { ModerationActions } from "./ModerationActions";
import { Rows } from "./Rows";

const who = (handle: string | null) => (handle ? `@${handle}` : "a deleted account");
const profile = (handle: string | null, label: string) => (handle ? <TextLink href={`/people/${handle}`}>{label}</TextLink> : label);

// The moderation queue: what was reported, by whom, the reason they gave, and what to do about it. Newest first.
export function ReportPanels({ reports }: { reports: AdminOverview["reports"] }) {
  return (
    <>
      <Panel title="Reported profiles" count={reports.profiles.length}>
        <Rows
          empty="No profiles have been reported."
          rows={reports.profiles.map((r) => ({
            label: profile(r.handle, `${who(r.handle)}${r.name ? ` · ${r.name}` : ""}`),
            detail: `${r.reason ?? "No reason given"} · by ${who(r.reporter)} · ${timeAgo(r.at)} · ${r.times > 1 ? `${r.times} reports` : "1 report"}${r.hasPhoto ? " · has a photo" : ""}`,
            value: r.handle ? (
              <ModerationActions
                actions={[
                  { label: "Dismiss", path: `/admin/users/${encodeURIComponent(r.handle)}/reports`, done: "Reports dismissed" },
                  ...(r.hasPhoto ? [{ label: "Remove photo", path: `/admin/users/${encodeURIComponent(r.handle)}/avatar`, done: "Photo removed", danger: true }] : []),
                ]}
              />
            ) : (
              ""
            ),
          }))}
        />
      </Panel>
      <Panel title="Reported posts" count={reports.posts.length}>
        <Rows
          empty="No posts have been reported."
          rows={reports.posts.map((r) => ({
            label: r.body,
            detail: (
              <>
                {r.reason ?? "No reason given"} · posted by {profile(r.author, who(r.author))} · reported by {who(r.reporter)} · {timeAgo(r.at)}
              </>
            ),
            value: (
              <ModerationActions
                actions={[
                  { label: "Dismiss", path: `/admin/posts/${encodeURIComponent(r.postId)}/reports`, done: "Reports dismissed" },
                  { label: "Remove post", path: `/admin/posts/${encodeURIComponent(r.postId)}`, done: "Post removed", danger: true },
                ]}
              />
            ),
          }))}
        />
      </Panel>
    </>
  );
}
