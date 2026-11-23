import type { Basket } from "@/types/basket";

// Home's "Start with $5" basket while you own nothing: the featured one, else the first; none once you own a basket.
export const startBasket = (baskets: Basket[], owned: number) => (owned ? undefined : (baskets.find((b) => b.featured) ?? baskets[0]));
