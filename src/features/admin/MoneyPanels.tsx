import { Panel } from "@/components/data-display/Panel";
import { TextLink } from "@/components/ui/TextLink";
import { timeAgo } from "@/lib/time-ago";
import type { AdminOrder, AdminOverview, StatusCount } from "@/types/admin";
import { usd } from "./Headline";
import { inPeriod } from "./period";
import { Rows } from "./Rows";

const counts = (items: StatusCount[]) => items.map((s) => ({ label: s.status, value: s.count.toLocaleString() }));

const tone = (status: string) => (status === "filled" ? ("up" as const) : status === "failed" ? ("down" as const) : undefined);

function orderRow(o: AdminOrder) {
  const who = o.handle ? `@${o.handle}` : "someone";
  const tx = o.txHash ? (
    <TextLink href={`https://basescan.org/tx/${o.txHash}`} target="_blank" rel="noreferrer">
      view on Base
    </TextLink>
  ) : null;
  return {
    label: `${o.kind} ${o.basketId} · ${usd(o.amount)}`,
    detail: (
      <>
        {who} · {timeAgo(o.at)} {o.reason ? `· ${o.reason}` : ""} {tx}
      </>
    ),
    value: o.status,
    tone: tone(o.status),
  };
}

// Every order, where the money went, and what is failing or stuck.
export function MoneyPanels({ data }: { data: AdminOverview }) {
  const { orders } = data;
  return (
    <>
      <Panel title="Latest orders" className="lg:col-span-2">
        <Rows empty="No orders yet." rows={data.recent.orders.map(orderRow)} />
      </Panel>
      <Panel title="Orders by status">
        <Rows rows={orders.byStatus.map((s) => ({ label: s.status, value: s.total.toLocaleString(), detail: `${usd(s.volume)} · ${s.period} ${inPeriod(data.period)}`, tone: tone(s.status) }))} />
      </Panel>
      <Panel title={`Why orders failed (${inPeriod(data.period)})`}>
        <Rows empty="No failed orders in this period." rows={orders.failureReasons.map((r) => ({ label: r.reason, value: r.count.toLocaleString(), tone: "down" as const }))} />
      </Panel>
      <Panel title={`Most bought baskets (${inPeriod(data.period)})`}>
        <Rows empty="No buys yet." rows={orders.topBaskets.map((b) => ({ label: b.basketId, value: usd(b.volume), detail: `${b.buys} buys` }))} />
      </Panel>
      <Panel title="Recurring buys and gifts">
        <Rows
          rows={[
            ...data.recurring.byStatus.map((s) => ({ label: `Recurring: ${s.status}`, value: s.count.toLocaleString() })),
            { label: "Recurring overdue", value: data.recurring.overdue.toLocaleString(), tone: data.recurring.overdue ? ("down" as const) : undefined },
            ...data.gifts.map((s) => ({ label: `Gifts: ${s.status}`, value: s.count.toLocaleString() })),
          ]}
        />
      </Panel>
      <Panel title="On-chain transactions">
        <Rows empty="None sent yet (trades are simulated until the switch)." rows={counts(data.chain)} />
      </Panel>
    </>
  );
}
