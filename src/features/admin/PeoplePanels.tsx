import { Panel } from "@/components/data-display/Panel";
import { timeAgo } from "@/lib/time-ago";
import type { AdminOverview } from "@/types/admin";
import { inPeriod } from "./period";
import { Rows } from "./Rows";

const share = (part: number, whole: number) => (whole ? `${Math.round((part / whole) * 100)}%` : "0%");

// Who signed up, how far they got towards trading, and where they are.
export function PeoplePanels({ data }: { data: AdminOverview }) {
  const { people, social } = data;
  const step = (label: string, n: number) => ({ label, value: n.toLocaleString(), detail: `${share(n, people.total)} of everyone` });
  return (
    <>
      <Panel title="Sign-up to trading">
        <Rows
          rows={[
            step("Signed up", people.total),
            step("Chose a username", people.onboarded),
            step("Has a wallet", people.wallets),
            step("Confirmed eligible", people.eligible),
            { label: "Declared one country, connected from another", value: people.countryMismatch.toLocaleString(), tone: people.countryMismatch ? "down" : undefined },
            step("Turned on trading", people.tradingOn),
            { label: "Linked X", value: people.xLinked.toLocaleString() },
            { label: "Deleted accounts", value: people.deleted.toLocaleString() },
          ]}
        />
      </Panel>
      <Panel title="Newest people">
        <Rows
          empty="No sign-ups yet."
          rows={data.recent.signups.map((s) => ({
            label: s.handle ? `@${s.handle}` : "(no username yet)",
            detail: [s.name, s.country, s.device, s.tradingOn ? "trading on" : null].filter(Boolean).join(" · "),
            value: timeAgo(s.at),
          }))}
        />
      </Panel>
      <Panel title="Countries">
        <Rows rows={data.countries.map((c) => ({ label: c.country, value: c.count.toLocaleString(), detail: share(c.count, people.total) }))} />
      </Panel>
      <Panel title="Community and devices">
        <Rows
          rows={[
            { label: "Posts", value: social.posts.toLocaleString(), detail: `${social.postsPeriod} ${inPeriod(data.period)}` },
            { label: "Follows", value: social.follows.toLocaleString() },
            { label: "Reported posts", value: social.reports.toLocaleString(), tone: social.reports ? "down" : undefined },
            { label: "Reported profiles", value: social.profileReports.toLocaleString(), tone: social.profileReports ? "down" : undefined },
            { label: "Blocks", value: social.blocks.toLocaleString() },
            { label: "Phones with push", value: (social.iosDevices + social.androidDevices).toLocaleString(), detail: `${social.iosDevices} iOS · ${social.androidDevices} Android` },
          ]}
        />
      </Panel>
    </>
  );
}
