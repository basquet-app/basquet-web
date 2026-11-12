import { Panel } from "@/components/data-display/Panel";
import { TextLink } from "@/components/ui/TextLink";
import { timeAgo } from "@/lib/time-ago";
import type { PosthogSummary, SentrySummary } from "@/types/admin";
import { Rows } from "./Rows";

const open = (href: string, label: string) => (
  <TextLink href={href} target="_blank" rel="noreferrer">
    {label}
  </TextLink>
);

// What people did in the apps this week, from PostHog.
export function PosthogPanels({ posthog }: { posthog: PosthogSummary | null }) {
  if (!posthog) return <Panel title="PostHog">{<p className="text-small text-ink-3">Not connected. Set POSTHOG_PERSONAL_API_KEY and POSTHOG_PROJECT_ID on the API to see usage here.</p>}</Panel>;
  if ("error" in posthog) return <Panel title="PostHog">{<p className="text-small text-down">{posthog.error}</p>}</Panel>;
  return (
    <>
      <Panel title="Usage (PostHog)" action={open(posthog.url, "Open PostHog")}>
        <Rows
          rows={[
            { label: "People active today", value: posthog.peopleDay.toLocaleString(), detail: `${posthog.peopleWeek.toLocaleString()} this week` },
            { label: "Events today", value: posthog.eventsDay.toLocaleString(), detail: `${posthog.eventsWeek.toLocaleString()} this week` },
            ...posthog.daily.slice(-7).map((d) => ({ label: d.day, value: d.people.toLocaleString(), detail: `${d.events.toLocaleString()} events` })),
          ]}
        />
      </Panel>
      <Panel title="Events (7 days)">
        <Rows empty="No events yet." rows={posthog.events.map((e) => ({ label: e.event, value: e.week.toLocaleString(), detail: `${e.day.toLocaleString()} today` }))} />
      </Panel>
      <Panel title="Most viewed pages (7 days)">
        <Rows empty="No page views yet." rows={posthog.pages.map((p) => ({ label: p.path, value: p.views.toLocaleString() }))} />
      </Panel>
    </>
  );
}

// Unresolved errors seen in the last day, from Sentry.
export function SentryPanel({ sentry }: { sentry: SentrySummary | null }) {
  if (!sentry) return <Panel title="Sentry">{<p className="text-small text-ink-3">Not connected. Set SENTRY_AUTH_TOKEN, SENTRY_ORG and SENTRY_PROJECTS on the API to see errors here.</p>}</Panel>;
  return (
    <Panel title="Errors today (Sentry)" count={sentry.eventsDay} action={open(sentry.url, "Open Sentry")} className="lg:col-span-2">
      {sentry.errors.map((e) => (
        <p key={e} className="mb-2 text-small text-down">
          {e}
        </p>
      ))}
      <Rows
        empty="No unresolved errors in the last 24 hours."
        rows={sentry.issues.map((i) => ({
          label: open(i.url, i.title),
          detail: `${i.project} · ${i.where || i.level} · ${i.people} people · last ${timeAgo(i.lastSeen)} ago`,
          value: i.events.toLocaleString(),
          tone: "down" as const,
        }))}
      />
    </Panel>
  );
}
