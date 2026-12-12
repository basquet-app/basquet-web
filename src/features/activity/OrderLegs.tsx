import { StockIcon } from "@/components/market/StockIcon";
import { toMoney } from "@/api/mappers";
import type { OrderLeg } from "@/api/types";
import { formatShares, formatUsd } from "@/lib/format";

// Each stock the order traded: how many shares, at what average price, and the dollars.
// A failed order bought nothing, so its stocks read "Not bought" rather than waiting.
export function OrderLegs({ title, legs, names, failed, plain }: { title: string; legs: OrderLeg[]; names: Record<string, string>; failed?: boolean; plain?: boolean }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className={plain ? "text-lead font-semibold" : "text-small font-semibold text-ink-2"}>{title}</h2>
      <ul className={plain ? "flex flex-col border-b border-line" : "flex flex-col rounded-md bg-glass-2 px-4 shadow-hairline"}>
        {legs.map((leg) => (
          <li key={`${leg.ticker}-${leg.side ?? "buy"}`} className="flex items-center gap-3 border-line py-3 not-first:border-t">
            <StockIcon ticker={leg.ticker} size={36} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-control font-semibold">{names[leg.ticker] ?? leg.ticker}</p>
              <p className="text-small text-ink-2 tabular-nums">
                {leg.shares && leg.price ? `${formatShares(leg.shares)} shares · avg ${formatUsd(toMoney(leg.price))}` : `${leg.ticker} · ${failed ? "Not bought" : "Waiting to fill"}`}
              </p>
            </div>
            <span className="text-control font-semibold tabular-nums">{leg.amount ? formatUsd(toMoney(leg.amount)) : "–"}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
