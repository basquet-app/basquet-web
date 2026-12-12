import { Icon } from "@/components/ui/Icon";
import { PRICE_LIMIT_NOTE } from "@/constants/order-copy";
import { feePercent, formatFee } from "@/lib/creator-fee";
import { ORDER_LIMIT, buyShortfall, maxBuyAmount } from "@/lib/amount";
import { formatUsd } from "@/lib/format";
import type { Basket } from "@/types/basket";
import { OrderSplit } from "./OrderSplit";
import { useCreatorFee } from "./useCreatorFee";

type Props = { basket: Pick<Basket, "allocation" | "creatorFee" | "curator">; amount: number; minAmount: number; balance?: number };

export function BuySummary({ basket, amount, minAmount, balance }: Props) {
  const fee = useCreatorFee(basket, amount);
  const count = basket.allocation.length;
  const shortfall = balance === undefined || amount > ORDER_LIMIT ? 0 : buyShortfall(amount, minAmount, balance);
  return (
    <div className="w-full text-left text-small">
      <details className="group border-y border-line">
        <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium focus-ring [&::-webkit-details-marker]:hidden">
          Stock breakdown
          <span className="ml-auto text-ink-2">{count} {count === 1 ? "stock" : "stocks"}</span>
          <Icon name="chevron-right" size={16} className="rotate-90 text-ink-2 group-open:-rotate-90" />
        </summary>
        <div className="pb-3">
          <OrderSplit basket={basket} amount={amount} stocksOnly />
          <p className="mt-2 text-caption text-ink-2">{PRICE_LIMIT_NOTE}</p>
        </div>
      </details>
      <div className="mt-3 flex flex-col gap-1">
        {/* The same figure Max fills: cash rounded down to the cent, up to the per-order limit. Over the limit, the total cash is shown apart. */}
        {balance !== undefined && <p className="flex justify-between gap-3"><span className="text-ink-2">Available to spend</span><span className="font-medium tabular-nums">{formatUsd(maxBuyAmount(balance))}</span></p>}
        {balance !== undefined && balance > ORDER_LIMIT && <p className="text-caption text-ink-2">{formatUsd(balance)} in your balance. Up to {formatUsd(ORDER_LIMIT)} per order.</p>}
        <p className="flex justify-between gap-3"><span className="text-ink-2">Network fee</span><span>$0.00</span></p>
        {fee && <p className="flex justify-between gap-3"><span className="text-ink-2">Creator fee included ({feePercent(fee.bps)})</span><span>{formatFee(fee.amount)}</span></p>}
        {shortfall > 0 && <p className="mt-1 text-ink">Add {formatUsd(shortfall)} more to buy.</p>}
      </div>
    </div>
  );
}
