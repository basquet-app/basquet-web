import { BasketCard } from "@/components/market/BasketCard";
import { listBaskets } from "@/services/catalog";

// This week's featured basket, live from the catalog; left out quietly if the backend can't be reached.
export async function FeaturedBasket() {
  const baskets = await listBaskets().catch(() => []);
  const basket = baskets.find((b) => b.featured) ?? baskets[0];
  return basket ? <BasketCard basket={basket} className="max-w-100" /> : null;
}
