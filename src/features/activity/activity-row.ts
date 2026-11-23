import { formatUsd } from "@/lib/format";
import type { ActivityItem } from "@/types/portfolio";

// Orders, withdrawals, deposits and creator fees open their own detail; gifts open Gifts, as before.
const HAS_DETAIL = /^(order|withdrawal|deposit|fee):/;

export const activityHref = (item: ActivityItem) => (HAS_DETAIL.test(item.id) ? `/activity/${encodeURIComponent(item.id)}` : item.href);

// "+$5.00" for money in, "$5.00" for money out, null when the row moved no money.
export const activityAmount = (item: ActivityItem) => (item.amount === undefined ? null : `${item.incoming ? "+" : ""}${formatUsd(item.amount)}`);

// Still running in amber, failed in red; everything else keeps the row's own colour.
export const activityTone = (item: ActivityItem) => (item.pending ? "text-amber" : item.failed ? "text-down" : undefined);
