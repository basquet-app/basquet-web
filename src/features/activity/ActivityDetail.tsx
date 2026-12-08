"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { EmptyState } from "@/components/data-display/EmptyState";
import { Button } from "@/components/ui/Button";
import type { OrderDto } from "@/api/types";
import { isPending } from "@/services/client/orders";
import type { PastWithdrawal } from "@/services/client/withdrawals";
import type { ActivityDetailData } from "@/services/activity";
import { DepositDetail, EarningDetail } from "./EarningDetail";
import { OrderDetail, orderLine } from "./OrderDetail";
import { WithdrawalDetail } from "./TransferDetail";
import { useLiveRecord } from "./useLiveRecord";

const sending = (w: PastWithdrawal) => w.status === "created";

// One line of Activity in full, refreshed while an order or withdrawal is still settling; or why it can't be shown.
export function ActivityDetail({ data }: { data: ActivityDetailData }) {
  const router = useRouter();
  const order = useLiveRecord<OrderDto>(data.order, data.order ? `/orders/${encodeURIComponent(data.order.id)}` : null, "order", isPending);
  const withdrawal = useLiveRecord(data.withdrawal, data.withdrawal ? `/withdrawals/${encodeURIComponent(data.withdrawal.id)}` : null, "withdrawal", sending);
  const { item } = data;

  if (order) return <OrderDetail order={order} line={item?.title ?? orderLine(order, data.basket)} icon={item?.icon} basket={data.basket} names={data.names} />;
  const single = (detail: ReactNode) => <div className="w-full max-w-130">{detail}</div>;
  if (withdrawal) return single(<WithdrawalDetail withdrawal={withdrawal} />);
  if (item && data.type === "deposit") return single(<DepositDetail item={item} />);
  if (item && data.type === "fee") return single(<EarningDetail item={item} />);
  if (data.state === "failed")
    return single(
      <EmptyState
        kind="err"
        icon="alert"
        title="Couldn’t load this"
        description="Check your connection and try again. Your money is safe."
        actions={<Button onClick={() => router.refresh()}>Try again</Button>}
      />,
    );
  return single(<EmptyState kind="info" icon="search" title="Couldn’t find this" description="It may have been removed, or it belongs to another account." />);
}
