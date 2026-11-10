import { StockIcon } from "@/components/market/StockIcon";
import { Delta } from "@/components/ui/Delta";
import type { Stock } from "@/types/stock";

// Why the balance moved today: the biggest movers inside your baskets as small glass chips.
export function TodayMovers({ stocks }: { stocks: Stock[] }) {
  if (!stocks.length) return null;
  return (
    <ul aria-label="Today's biggest movers" className="-mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-wrap lg:px-0">
      {stocks.map((s) => (
        <li key={s.ticker} className="glass glass-rim flex flex-none items-center gap-1.5 rounded-full py-1 pr-3 pl-1">
          <StockIcon ticker={s.ticker} color={s.color} size={24} />
          <span className="text-small font-semibold">{s.ticker}</span>
          <Delta value={s.change} size="sm" />
        </li>
      ))}
    </ul>
  );
}
