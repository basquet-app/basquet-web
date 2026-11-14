import type { Basket } from "@/types/basket";
import { makerHandle } from "@/lib/curated";
import type { SubjectPreview } from "@/types/social";

// Logos, return and link shown under a post about a basket.
export function basketPreview(basket: Basket): SubjectPreview {
  return {
    href: `/baskets/${basket.id}`,
    caption: `${basket.allocation.length} stocks${makerHandle(basket) ? ` · by ${makerHandle(basket)}` : ""}`,
    returnPct: basket.returnPct,
    period: basket.period,
    items: basket.allocation.slice(0, 3),
  };
}
