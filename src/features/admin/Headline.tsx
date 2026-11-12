import { formatUsd } from "@/lib/format";
import { timeAgo } from "@/lib/time-ago";
import type { AdminOverview } from "@/types/admin";
import { Stat, StatGrid } from "./Stat";

export const usd = (amount: string) => formatUsd(Number(amount));

// The eight numbers to read first: growth, money in, trading, and whether anything is stuck or failing.
export function Headline({ data }: { data: AdminOverview }) {
  const status = (name: string) => data.orders.byStatus.find((s) => s.status === name);
  const filled = status("filled");
  const failed = status("failed");
  const { people, deposits, orders } = data;
  return (
    <StatGrid>
      <Stat label="People" value={people.total.toLocaleString()} hint={`+${people.day} today · +${people.week} this week`} />
      <Stat label="Trading on" value={people.tradingOn.toLocaleString()} hint={`${people.eligible} eligible · ${people.wallets} with a wallet`} />
      <Stat label="Deposits" value={usd(deposits.amount)} hint={`${usd(deposits.amountDay)} today · ${deposits.total} total, ${deposits.byCard} by card`} />
      <Stat label="Filled volume" value={usd(filled?.volume ?? "0")} hint={`${usd(filled?.volumeDay ?? "0")} today · ${filled?.total ?? 0} orders`} />
      <Stat label="Orders today" value={orders.byStatus.reduce((n, s) => n + s.day, 0).toLocaleString()} hint={`${filled?.day ?? 0} filled · ${failed?.day ?? 0} failed`} />
      <Stat label="Failed this week" value={(failed?.week ?? 0).toLocaleString()} tone={failed?.week ? "down" : "neutral"} hint={orders.failureReasons[0]?.reason ?? "None"} />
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
