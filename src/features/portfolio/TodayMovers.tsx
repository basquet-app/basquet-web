import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import type { Stock } from "@/types/stock";

// Why the balance moved today: the biggest movers inside your baskets, as a quiet strip under the change.
export function TodayMovers({ stocks }: { stocks: Stock[] }) {
  if (!stocks.length) return null;
  return (
    <div className="flex items-center gap-3 max-lg:-mx-4 max-lg:overflow-x-auto max-lg:px-4">
      <span className="flex-none text-small text-ink-3">Moving today</span>
      <ul aria-label="Today's biggest movers" className="flex gap-1.5 lg:flex-wrap">
        {stocks.map((s) => (
          <li key={s.ticker} className="flex h-8 flex-none items-center gap-1.5 rounded-full bg-glass-2 pr-2.5 pl-1">
            <StockIcon ticker={s.ticker} color={s.color} size={22} />
            <span className="text-small font-semibold tracking-ticker">{s.ticker}</span>
            <Delta value={s.change} size="sm" />
          </li>
        ))}
      </ul>
    </div>
  );
}
