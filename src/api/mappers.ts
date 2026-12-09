import { colorAt } from "@/lib/stock-color";
import type { Basket } from "@/types/basket";
import type { Person } from "@/types/person";
import type { RecurringBuy } from "@/types/portfolio";
import type { AllocationItem, Stock } from "@/types/stock";
import { shortDay } from "@/lib/time-ago";
import type { BasketDto, RecurringDto, StockDto } from "./types";

// Someone whose account was removed still renders, as "Someone".
export const UNKNOWN_PERSON: Person = { name: "Someone", handle: "" };

export const toMoney = (value: string | null | undefined) => (value ? Number(value) : 0);

// Money goes back to the backend as a two-decimal string.
export const toAmount = (value: number) => value.toFixed(2);

// The backend links to app routes (/basket/:id, /user/:handle); the web uses /baskets and /people.
export function toWebHref(href: string) {
  return href.replace(/^\/basket\//, "/baskets/").replace(/^\/user\//, "/people/");
}

// Each stock gets its place colour, so charts and logos agree with the basket's order.
export const withColors = (items: AllocationItem[]): AllocationItem[] => items.map((item, i) => ({ ...item, color: colorAt(i, item.color) }));

export function toBasket(dto: BasketDto): Basket {
  return { ...dto, curator: dto.curator ?? UNKNOWN_PERSON, allocation: withColors(dto.allocation), minAmount: toMoney(dto.minAmount) };
}

export function toStock(dto: StockDto, index = 0): Stock {
  return { ticker: dto.ticker, name: dto.name, price: toMoney(dto.price), change: dto.change, color: colorAt(index), tradable: dto.tradable ?? true, token: dto.token ?? undefined };
}

const CADENCE_LABEL = { weekly: "every week", monthly: "every month" } as const;

export function toRecurring(dto: RecurringDto): RecurringBuy {
  return { id: dto.id, basketId: dto.basketId, amount: toMoney(dto.amount), cadence: CADENCE_LABEL[dto.cadence], nextBuy: shortDay(dto.nextRunAt), buys: dto.buys, paused: dto.status === "paused" };
}
