import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { BasketView } from "@/features/baskets/BasketView";
import { getBasket, listBaskets } from "@/services/catalog";

export async function generateStaticParams() {
  const baskets = await listBaskets();
  return baskets.map((b) => ({ id: b.id }));
}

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
