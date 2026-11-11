import { api } from "@/api/browser";
import type { BasketDto } from "@/api/types";

type NewBasket = { name: string; description: string; weights: { ticker: string; weight: number }[] };

// Your own basket, curated by you; weights are whole percents that add up to 100.
export async function createBasket(basket: NewBasket) {
  return (await api<{ basket: BasketDto }>("/baskets", { method: "POST", body: { ...basket, description: basket.description || undefined } })).basket;
}

// A copy of someone's weights under your name, to edit or buy.
export async function copyBasket(id: string) {
  return (await api<{ basket: BasketDto }>(`/baskets/${encodeURIComponent(id)}/copy`, { method: "POST", body: {} })).basket;
}
