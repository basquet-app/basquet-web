import { BASKETS } from "@/data/baskets";
import { STOCKS } from "@/data/stocks";
import type { AllocationItem } from "@/types/stock";

export type SearchHit = {
  id: string;
  kind: "basket" | "stock";
  title: string;
  caption: string;
  href: string;
  change: number;
  items: AllocationItem[];
};

const LIMIT = 5;

function matches(query: string, ...fields: (string | undefined)[]) {
  return fields.some((f) => f?.toLowerCase().includes(query));
}

// Sync, in-memory search over the dummy catalog; swap for an API call later.
export function searchCatalog(raw: string): SearchHit[] {
  const query = raw.trim().toLowerCase();
  if (!query) return [];
  const baskets: SearchHit[] = BASKETS.filter((b) => matches(query, b.name, b.description, ...(b.tags ?? []).map((t) => t.label)))
    .slice(0, LIMIT)
    .map((b) => ({
      id: `basket:${b.id}`,
      kind: "basket",
      title: b.name,
      caption: `Basket · ${b.allocation.length} stocks`,
      href: `/baskets/${b.id}`,
      change: b.returnPct,
      items: b.allocation.slice(0, 3),
    }));
  const stocks: SearchHit[] = Object.values(STOCKS)
    .filter((s) => matches(query, s.ticker, s.name))
    .flatMap((s) => {
      const home = BASKETS.find((b) => b.allocation.some((a) => a.label === s.ticker));
      if (!home) return [];
      return [{
        id: `stock:${s.ticker}`,
        kind: "stock" as const,
        title: s.name,
        caption: `${s.ticker} · in ${home.name}`,
        href: `/baskets/${home.id}`,
        change: s.change,
        items: [{ label: s.ticker, weight: 100 }],
      }];
    })
    .slice(0, LIMIT);
  return [...baskets, ...stocks];
}
