import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { BasketView } from "@/features/baskets/BasketView";
import { getBasket } from "@/services/catalog";

export async function generateMetadata({ params }: PageProps<"/baskets/[id]">): Promise<Metadata> {
  const basket = await getBasket((await params).id);
  return { title: basket?.name ?? "Basket" };
}

export default function BasketPage({ params }: PageProps<"/baskets/[id]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <BasketView params={params} />
    </Suspense>
  );
}
