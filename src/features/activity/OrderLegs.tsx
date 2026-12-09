import { StockIcon } from "@/components/market/StockIcon";
import { toMoney } from "@/api/mappers";
import type { OrderLeg } from "@/api/types";
import { formatUsd } from "@/lib/format";

const shares = (value: string) => Number(value).toFixed(4).replace(/\.?0+$/, "");

// Each stock the order traded: how many shares, at what average price, and the dollars.
// A failed order bought nothing, so its stocks read "Not bought" rather than waiting.
export function OrderLegs({ title, legs, names, failed }: { title: string; legs: OrderLeg[]; names: Record<string, string>; failed?: boolean }) {
  return (
    <section className="flex flex-col gap-2">
      <h2 className="text-small font-semibold text-ink-2">{title}</h2>
      <ul className="flex flex-col rounded-md bg-glass-2 px-4 shadow-hairline">
        {legs.map((leg) => (
          <li key={`${leg.ticker}-${leg.side ?? "buy"}`} className="flex items-center gap-3 border-line py-3 not-first:border-t">
            <StockIcon ticker={leg.ticker} size={36} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-control font-semibold">{names[leg.ticker] ?? leg.ticker}</p>
              <p className="truncate text-small text-ink-3 tabular-nums">
                {leg.shares && leg.price ? `${shares(leg.shares)} shares · avg ${formatUsd(toMoney(leg.price))}` : `${leg.ticker} · ${failed ? "Not bought" : "Waiting to fill"}`}
              </p>
            </div>
            <span className="text-control font-semibold tabular-nums">{leg.amount ? formatUsd(toMoney(leg.amount)) : "–"}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
