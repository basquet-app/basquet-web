"use client";

import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { toMoney } from "@/api/mappers";
import type { OrderDto } from "@/api/types";
import { PRICE_PENDING_NOTE } from "@/constants/copy";
import type { IconName } from "@/constants/icons";
import { BuyButton } from "@/features/trading/BuyButton";
import { GasFree } from "@/features/trading/GasFree";
import { formatUsd } from "@/lib/format";
import { isPending } from "@/services/client/orders";
import type { Basket } from "@/types/basket";
import { CopyValue } from "./CopyValue";
import { DetailHero } from "./DetailHero";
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
  const sides = order.kind === "rebalance" ? [["Sold", legs.filter((l) => l.side === "sell")], ["Bought", legs.filter((l) => l.side !== "sell")]] as const : [[order.kind === "buy" ? "What you got" : "What you sold", legs]] as const;

  return (
    <TwoColumn
      className="max-w-130 xl:max-w-none"
      main={
        <>
          <DetailHero wide icon={icon} line={line} amount={total} tone={pending ? "pending" : failed ? "failed" : "done"} status={pending ? "Processing" : failed ? "Failed" : "Completed"} />
          {sides.map(([title, list]) => (list.length ? <OrderLegs key={title} title={title} legs={list} names={names} /> : null))}
          {pending ? <p className="px-2 text-center text-caption text-ink-3 xl:text-left">{PRICE_PENDING_NOTE}</p> : null}
        </>
      }
      rail={
        <div className="flex flex-col gap-3">
          <DetailRows rows={rows} />
          {order.kind === "buy" && !pending ? (
            <BuyButton basketId={order.basketId} basket={basket} size="lg" block>
              Buy again
            </BuyButton>
          ) : null}
          <ExplorerLink hash={order.txHash} />
        </div>
      }
    />
  );
}
