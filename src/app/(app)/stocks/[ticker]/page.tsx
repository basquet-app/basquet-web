import type { Metadata } from "next";
import { Suspense } from "react";
import { PageSkeleton } from "@/components/layout/PageSkeleton";
import { StockView } from "@/features/stocks/StockView";
import { shareMetadata } from "@/lib/share-metadata";
import { getStock } from "@/services/catalog";

export async function generateMetadata({ params }: PageProps<"/stocks/[ticker]">): Promise<Metadata> {
  const stock = await getStock(decodeURIComponent((await params).ticker));
  if (!stock) return { title: "Stock" };
  const description = `${stock.name} (${stock.ticker}) on Basquet: its price, chart and the baskets that hold it.`;
  return { title: `${stock.name} (${stock.ticker})`, description, ...shareMetadata(stock.name, description) };
}

export default function StockPage({ params }: PageProps<"/stocks/[ticker]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <StockView params={params} />
    </Suspense>
  );
}
