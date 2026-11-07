import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { BuyView } from "@/features/trading/BuyView";
import { getBasket, listBaskets } from "@/services/catalog";

export async function generateStaticParams() {
  const baskets = await listBaskets();
  return baskets.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: PageProps<"/baskets/[id]/buy">): Promise<Metadata> {
  const basket = await getBasket((await params).id);
  return { title: basket ? `Buy ${basket.name}` : "Buy" };
}

export default function BuyPage({ params }: PageProps<"/baskets/[id]/buy">) {
  return (
    <Suspense fallback={<PageSkeleton rail={false} />}>
      <BuyView params={params} />
    </Suspense>
  );
}
