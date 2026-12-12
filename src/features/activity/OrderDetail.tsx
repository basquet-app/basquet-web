"use client";

import type { DetailRow } from "@/components/dialogs/DetailRows";
import { toMoney } from "@/api/mappers";
import type { OrderDto } from "@/api/types";
import { PRICE_PENDING_NOTE } from "@/constants/copy";
import type { IconName } from "@/constants/icons";
import { BuyButton } from "@/features/trading/BuyButton";
import { GasFree } from "@/features/trading/GasFree";
import { formatUsd } from "@/lib/format";
import { isPending } from "@/services/client/orders";
import type { Basket } from "@/types/basket";
import { CopyValue } from "@/components/ui/CopyValue";
import { StockIcon } from "@/components/market/StockIcon";
import { DetailHero } from "./DetailHero";
import { DetailLayout } from "./DetailLayout";
import { ExplorerLink } from "./ExplorerLink";
import { OrderLegs } from "./OrderLegs";
import { useDateTime } from "./useDateTime";
import { formatFee } from "@/lib/creator-fee";

type OrderDetailProps = { order: OrderDto; line: string; icon?: IconName; basket?: Basket; names?: Record<string, string> };

const VERBS = { buy: "Bought", sell: "Sold", sell_stock: "Sold", rebalance: "Rebalanced" } as const;
export const orderLine = (order: OrderDto, basket?: Basket) => `${VERBS[order.kind]} ${basket?.name ?? "basket"}`;

// A buy, sell or rebalance: when it ran, what it cost, and every stock it traded.
export function OrderDetail({ order, line, icon = "plus", basket, names = {} }: OrderDetailProps) {
  const when = useDateTime();
  const pending = isPending(order);
  const failed = order.status === "failed";
  const legs = order.legs ?? [];
  const total = toMoney(order.filled ?? order.amount);
  const cash = order.kind === "buy" ? { label: "Paid from", value: "Cash" } : order.kind === "rebalance" ? null : { label: "Paid to", value: "Cash" };
  const rows: DetailRow[] = [
    { label: "Placed", value: when(order.createdAt) },
    ...(order.status === "filled" && order.updatedAt ? [{ label: "Filled", value: when(order.updatedAt) }] : []),
    ...(pending ? [{ label: "Price", value: "Set when the order fills" }] : []),
    ...(failed ? [{ label: "Reason", value: order.failureReason ?? "Unknown" }] : []),
    ...(cash ? [cash] : []),
    { label: "Network fee", value: <GasFree /> },
    ...(order.fee ? [{ label: "Creator fee", value: `${formatFee(toMoney(order.fee.amount))} · to @${order.fee.recipient.handle ?? "the maker"}` }] : []),
    { label: "Total", value: formatUsd(total) },
    { label: "Order ID", value: <CopyValue value={order.id} what="Order ID" /> },
  ];
  const sides = order.kind === "rebalance" ? [["Sold", legs.filter((l) => l.side === "sell")], ["Bought", legs.filter((l) => l.side !== "sell")]] as const : [[order.kind === "buy" ? (failed ? "What you tried to buy" : "What you got") : failed ? "What you tried to sell" : "What you sold", legs]] as const;

  const tickers = [...new Set(legs.map((l) => l.ticker))].slice(0, 4);
  const logos = tickers.length ? (
    <span className="flex">
      {tickers.map((t) => (
        <StockIcon key={t} ticker={t} size={44} className="size-16 ring-4 ring-canvas not-first:-ml-3" />
      ))}
    </span>
  ) : undefined;

  return (
    <DetailLayout
      hero={<DetailHero icon={icon} visual={logos} line={line} amount={total} tone={pending ? "pending" : failed ? "failed" : "done"} status={pending ? "Processing" : failed ? "Failed" : "Completed"} />}
      rows={rows}
      note={pending ? PRICE_PENDING_NOTE : undefined}
      actions={
        <>
          {order.kind === "buy" && !pending ? (
            <BuyButton basketId={order.basketId} basket={basket} size="lg" className="w-full sm:w-64">
              Buy again
            </BuyButton>
          ) : null}
          <ExplorerLink hash={order.txHash} />
        </>
      }
    >
      {sides.map(([title, list]) => (list.length ? <OrderLegs plain key={title} title={title} legs={list} names={names} failed={failed} /> : null))}
    </DetailLayout>
  );
}
