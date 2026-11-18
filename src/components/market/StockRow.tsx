import type { ReactNode } from "react";
import { LiveChange, LivePrice } from "@/components/market/LiveQuote";
import { StockIcon } from "@/components/market/StockIcon";
import { cn } from "@/lib/cn";
import type { Stock } from "@/types/stock";

type StockRowProps = Stock & {
  meta?: string;
  trailing?: ReactNode;
  card?: boolean;
  className?: string;
};

export function StockRow({ ticker, name, color, price, change, meta, trailing, card, className }: StockRowProps) {
  return (
    <div
      className={cn(
        "flex min-h-17 w-full items-center gap-3 rounded-md px-4 py-3 transition-colors",
        card ? "glass glass-rim hover:bg-glass-2" : "hover:bg-glass",
        className,
      )}
    >
      <StockIcon ticker={ticker} color={color} size={44} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-lead font-semibold">{name}</span>
        <span className="truncate text-caption text-ink-2 tabular-nums">
          <span className="font-semibold tracking-ticker">{ticker}</span>
          {meta ? ` · ${meta}` : null}
        </span>
      </span>
      <span className="flex flex-col items-end gap-0.5 tabular-nums">
        <LivePrice ticker={ticker} price={price} change={change} className="text-lead font-semibold" />
        <LiveChange ticker={ticker} price={price} change={change} size="sm" />
      </span>
      {trailing}
    </div>
  );
}
