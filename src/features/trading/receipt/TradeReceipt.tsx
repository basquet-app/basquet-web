import { toMoney } from "@/api/mappers";
import type { OrderLeg } from "@/api/types";
import { StockIcon } from "@/components/market/StockIcon";
import { formatShares, formatUsd } from "@/lib/format";

type TradeReceiptProps = {
  amount: number;
  basketName: string;
  legs: OrderLeg[];
  names: Record<string, string>;
  sold?: boolean;
  repeats?: string;
};

const today = () => new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

// The order as a paper receipt that prints down out of a slot: the total, each stock, then the date and fees.
export function TradeReceipt({ amount, basketName, legs, names, sold, repeats }: TradeReceiptProps) {
  return (
    <div className="relative w-full">
      <div aria-hidden className="relative z-10 h-3 rounded-full bg-glass-3 shadow-hairline receipt-slot" />
      <div className="-mt-1.5 overflow-hidden px-3 pb-2">
        <div className="receipt-print receipt-edge bg-paper px-5 pt-5 pb-6 text-left text-on-paper shadow-lg">
          <p className="text-center text-caption tracking-wide uppercase opacity-60">{sold ? "Sold" : "Bought"} · {basketName}</p>
          <p className="mt-1 text-center text-heading font-semibold tabular-nums">{formatUsd(amount)}</p>
          <ul className="mt-3 flex flex-col border-t border-dashed border-current/20">
            {legs.map((leg) => (
              <li key={leg.ticker} className="flex items-center gap-3 border-b border-current/10 py-2">
                <StockIcon ticker={leg.ticker} size={28} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-small font-semibold">{names[leg.ticker] ?? leg.ticker}</span>
                  <span className="block text-caption tabular-nums text-pretty opacity-75">
                    {formatShares(leg.shares ?? 0)} shares <span className="whitespace-nowrap">· avg {formatUsd(toMoney(leg.price ?? "0"))}</span>
                  </span>
                </span>
                <span className="text-small font-semibold tabular-nums">{leg.amount ? formatUsd(toMoney(leg.amount)) : "–"}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-3 flex flex-col gap-1.5 text-caption">
            <div className="flex justify-between"><dt className="opacity-60">Date</dt><dd>{today()}</dd></div>
            <div className="flex justify-between"><dt className="opacity-60">Network fee</dt><dd className="font-semibold">Free</dd></div>
            {repeats ? <div className="flex justify-between"><dt className="opacity-60">Repeats</dt><dd>{repeats}</dd></div> : null}
          </dl>
        </div>
      </div>
    </div>
  );
}
