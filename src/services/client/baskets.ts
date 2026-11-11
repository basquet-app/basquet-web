import { api } from "@/api/browser";
import type { BasketDto } from "@/api/types";
import { track } from "@/lib/observability/analytics";

type NewBasket = { name: string; description: string; weights: { ticker: string; weight: number }[] };

// Your own basket, curated by you; weights are whole percents that add up to 100.
export async function createBasket(basket: NewBasket) {
  const created = (await api<{ basket: BasketDto }>("/baskets", { method: "POST", body: { ...basket, description: basket.description || undefined } })).basket;
  track("basket_created", { basketId: created.id, stocks: basket.weights.length });
  return created;
}

// A copy of someone's weights under your name, to edit or buy.
export async function copyBasket(id: string) {
  const copy = (await api<{ basket: BasketDto }>(`/baskets/${encodeURIComponent(id)}/copy`, { method: "POST", body: {} })).basket;
  track("basket_copied", { basketId: copy.id, from: id });
  return copy;
}
