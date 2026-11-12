import { formatUsd } from "@/lib/format";
import { timeAgo } from "@/lib/time-ago";
import type { AdminOverview } from "@/types/admin";
import { inPeriod } from "./period";
import { Stat, StatGrid } from "./Stat";

export const usd = (amount: string) => formatUsd(Number(amount));

// The eight numbers to read first: growth, money in, trading, and whether anything is stuck or failing.
export function Headline({ data }: { data: AdminOverview }) {
  const status = (name: string) => data.orders.byStatus.find((s) => s.status === name);
  const filled = status("filled");
  const failed = status("failed");
  const { people, deposits, orders } = data;
  const when = inPeriod(data.period);
  return (
    <StatGrid>
      <Stat label="People" value={people.total.toLocaleString()} hint={`+${people.period} ${when}`} />
      <Stat label="Trading on" value={people.tradingOn.toLocaleString()} hint={`${people.eligible} eligible · ${people.wallets} with a wallet`} />
      <Stat label="Deposits" value={usd(deposits.amount)} hint={`${usd(deposits.amountPeriod)} ${when} · ${deposits.total} total, ${deposits.byCard} by card`} />
      <Stat label="Filled volume" value={usd(filled?.volume ?? "0")} hint={`${usd(filled?.volumePeriod ?? "0")} ${when} · ${filled?.total ?? 0} orders`} />
      <Stat label={`Orders ${when}`} value={orders.byStatus.reduce((n, s) => n + s.period, 0).toLocaleString()} hint={`${filled?.period ?? 0} filled · ${failed?.period ?? 0} failed`} />
      <Stat label={`Failed ${when}`} value={(failed?.period ?? 0).toLocaleString()} tone={failed?.period ? "down" : "neutral"} hint={orders.failureReasons[0]?.reason ?? "None"} />
      <Stat
        label="Open orders"
        value={orders.open.count.toLocaleString()}
        tone={orders.open.count ? "down" : "neutral"}
        hint={orders.open.oldest ? `Oldest ${timeAgo(orders.open.oldest)} ago` : "Nothing waiting"}
      />
      <Stat label="Recurring buys" value={(data.recurring.byStatus.find((s) => s.status === "active")?.count ?? 0).toLocaleString()} hint={`${data.recurring.overdue} overdue · ${data.recurring.failing} failing`} />
    </StatGrid>
  );
}
