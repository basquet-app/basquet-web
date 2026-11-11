import { BasketCard } from "@/components/market/BasketCard";
import { listTrendingBaskets } from "@/services/catalog";

// The most-held baskets, live; nothing at all if the backend can't be reached.
export async function PopularBaskets() {
  const popular = await listTrendingBaskets(3).catch(() => []);
  return (
    <div className="grid w-full max-w-250 gap-4 text-left sm:grid-cols-2 lg:grid-cols-3">
      {popular.map((b) => <BasketCard key={b.id} basket={b} showDescription={false} />)}
    </div>
  );
}
