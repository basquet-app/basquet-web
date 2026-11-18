import type { Metadata } from "next";
import { Suspense } from "react";
import { RefreshEvery } from "@/components/session/RefreshEvery";
import { BasketViewSkeleton } from "@/features/baskets/BasketViewSkeleton";
import { BasketView } from "@/features/baskets/BasketView";
import { getBasket } from "@/services/catalog";
import { shareMetadata } from "@/lib/share-metadata";

export async function generateMetadata({ params }: PageProps<"/baskets/[id]">): Promise<Metadata> {
  const basket = await getBasket((await params).id);
  if (!basket) return { title: "Basket" };
  const description = `${basket.description} ${basket.allocation.length} stocks, from $5 on Basquet.`;
  return { title: basket.name, description, ...shareMetadata(basket.name, description) };
}

export default function BasketPage({ params }: PageProps<"/baskets/[id]">) {
  return (
    <>
      <RefreshEvery />
      <Suspense fallback={<BasketViewSkeleton />}>
        <BasketView params={params} />
      </Suspense>
    </>
  );
}
