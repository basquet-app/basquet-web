import { Panel } from "@/components/data-display/Panel";
import { timeAgo } from "@/lib/time-ago";
import type { AdminOverview } from "@/types/admin";
import { Rows } from "./Rows";

const LABELS: Record<string, string> = {
  privy: "Privy sign-in and wallets",
  tradingKey: "Trading key (real trades)",
  coinbaseOnramp: "Coinbase card deposits",
  builderCode: "Base Builder Code",
  ownBaseRpc: "Own Base RPC",
  sentry: "Sentry error reporting",
  posthog: "PostHog analytics",
  ask: "Ask (Claude)",
};

const onOff = (on: boolean) => ({ value: on ? "On" : "Off", tone: on ? ("up" as const) : ("down" as const) });

// How this deployment is set up, and whether the background work is keeping up.
export function SystemPanels({ data }: { data: AdminOverview }) {
  const { setup, catalog, jobs } = data;
  return (
    <>
      <Panel title="Setup">
        <Rows
          rows={[
            { label: "Environment", value: setup.environment },
            { label: "Trades", value: setup.executor === "aerodrome" ? "Real (Aerodrome)" : "Simulated", tone: setup.executor === "aerodrome" ? "up" : undefined },
            { label: "US location block", ...onOff(setup.geoRequired) },
            { label: "Card deposit limit", value: `$${setup.onrampMaxUsd.toLocaleString()}` },
            ...Object.entries(setup.configured).map(([key, on]) => ({ label: LABELS[key] ?? key, ...onOff(on) })),
          ]}
        />
      </Panel>
      <Panel title="Background jobs">
        <Rows
          empty={jobs ? "No jobs recorded." : "The worker hasn’t started against this database yet."}
          rows={(jobs ?? []).map((j) => ({ label: j.queue, detail: j.state, value: j.count.toLocaleString(), tone: j.state === "failed" ? ("down" as const) : undefined }))}
        />
      </Panel>
      <Panel title="Catalog and prices">
        <Rows
          rows={[
            { label: "Stocks", value: catalog.stocks.toLocaleString(), detail: `${catalog.priced} with a price` },
            { label: "Baskets", value: catalog.baskets.toLocaleString() },
            { label: "Prices last updated", value: catalog.updatedAt ? `${timeAgo(catalog.updatedAt)} ago` : "Never", tone: catalog.updatedAt ? undefined : "down" },
          ]}
        />
      </Panel>
    </>
  );
}
