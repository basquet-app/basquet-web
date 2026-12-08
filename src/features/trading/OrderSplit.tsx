"use client";

import type { ReactNode } from "react";
import { StockIcon } from "@/components/market/StockIcon";
import { useQuotes } from "@/components/session/LivePricesProvider";
import { cn } from "@/lib/cn";
import { feePercent, formatFee } from "@/lib/creator-fee";
import { formatUsd, formatUsdShort } from "@/lib/format";
import type { Basket } from "@/types/basket";
import { useCreatorFee } from "./useCreatorFee";

// payer: a gift's sender, who pays for this buy; no fee when they made the basket.
// About how many shares a dollar amount buys at the live price; empty until the price arrives.
const estShares = (dollars: number, price?: number) => (price && dollars > 0 ? ` · ≈${(dollars / price).toFixed(4)} sh` : "");

type OrderSplitProps = { basket: Pick<Basket, "allocation" | "creatorFee" | "curator">; amount: number; sell?: boolean; payer?: string | null; stocksOnly?: boolean };

// What the amount turns into, stock by stock, so the order reads as this basket and not just a number. A buy of someone
// else's basket ends with the maker's fee, which comes out of the same amount.
export function OrderSplit({ basket, amount, sell, payer, stocksOnly }: OrderSplitProps) {
  const buyFee = useCreatorFee(basket, amount, payer);
  const fee = sell ? null : buyFee;
  const invested = amount - (fee?.amount ?? 0);
  const quotes = useQuotes();
  return (
    <div className="flex w-full flex-col gap-2 text-left">
      {!stocksOnly && <p className="text-small font-medium text-ink-2">
        {sell ? "You sell" : "Your"} {formatUsdShort(amount)} {sell ? "across" : "buys"}
      </p>}
      <ul className="flex flex-col rounded-md bg-glass-2 px-4 shadow-hairline">
        {basket.allocation.map((a) => (
          <SplitRow key={a.label} icon={<StockIcon ticker={a.label} color={a.color} size={28} />} title={a.label} detail={`${Math.round(a.weight)}%${estShares((invested * a.weight) / 100, quotes[a.label]?.price)}`} value={(invested * a.weight) / 100} />
        ))}
        {fee && !stocksOnly ? <SplitRow title="Creator fee" detail={`${feePercent(fee.bps)} to @${fee.handle}`} value={fee.amount} format={formatFee} /> : null}
      </ul>
    </div>
  );
}

function SplitRow({ icon, title, detail, value, format = formatUsd }: { icon?: ReactNode; title: string; detail: string; value: number; format?: (v: number) => string }) {
  return (
    <li className="flex items-center gap-3 py-2.5 not-first:border-t not-first:border-line">
      {icon}
      <span className="min-w-0 flex-1">
        <span className={cn("block truncate text-control font-semibold", icon && "tracking-ticker")}>{title}</span>
        <span className="block truncate text-small text-ink-3 tabular-nums">{detail}</span>
      </span>
      <span className="text-control font-semibold tabular-nums">{format(value)}</span>
    </li>
  );
}
