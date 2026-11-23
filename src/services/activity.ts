import { isStatus } from "@/api/client";
import { serverApi } from "@/api/server";
import type { OrderDto } from "@/api/types";
import { parseActivityId } from "@/lib/activity-id";
import type { Basket } from "@/types/basket";
import type { ActivityItem } from "@/types/portfolio";
import type { PastWithdrawal } from "./client/withdrawals";
import { getBasket, getStock } from "./catalog";
import { listActivity } from "./portfolio";

export type ActivityDetailData = {
  type: string;
  state: "ok" | "missing" | "failed";
  /** The row from the Activity list: its title and icon, and everything a deposit or creator fee records. */
  item?: ActivityItem;
  order?: OrderDto;
  withdrawal?: PastWithdrawal;
  basket?: Basket;
  /** Stock names by ticker, for the order's legs. */
  names: Record<string, string>;
};

const record = (type: string, ref: string) =>
  type === "order"
    ? serverApi<{ order: OrderDto }>(`/orders/${encodeURIComponent(ref)}`).then((r) => r.order)
    : type === "withdrawal"
      ? serverApi<{ withdrawal: PastWithdrawal }>(`/withdrawals/${encodeURIComponent(ref)}`).then((r) => r.withdrawal)
      : Promise.resolve(undefined);

const namesFor = async (order?: OrderDto) => {
  const tickers = [...new Set((order?.legs ?? []).map((l) => l.ticker))];
  const stocks = await Promise.all(tickers.map((t) => getStock(t).catch(() => undefined)));
  return Object.fromEntries(stocks.flatMap((s) => (s ? [[s.ticker, s.name]] : [])));
};

// One line of Activity in full. An id that isn't yours reads as missing (the backend answers 404); anything else is a failed load.
export async function getActivityDetail(raw: string): Promise<ActivityDetailData> {
  const { id, type, ref } = parseActivityId(raw);
  try {
    const [items, full] = await Promise.all([listActivity(), record(type, ref)]);
    const item = items.find((i) => i.id === id);
    const order = type === "order" ? (full as OrderDto) : undefined;
    const withdrawal = type === "withdrawal" ? (full as PastWithdrawal) : undefined;
    if (!order && !withdrawal && !(item && (type === "deposit" || type === "fee"))) return { type, state: "missing", names: {} };
    const [basket, names] = await Promise.all([order ? getBasket(order.basketId).catch(() => undefined) : undefined, namesFor(order)]);
    return { type, state: "ok", item, order, withdrawal, basket, names };
  } catch (error) {
    return { type, state: isStatus(error, 400, 403, 404) ? "missing" : "failed", names: {} };
  }
}
