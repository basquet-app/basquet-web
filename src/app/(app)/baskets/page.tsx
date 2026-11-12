import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { BasketExplorer } from "@/features/baskets/BasketExplorer";
import { BuildBasketButton } from "@/features/builder/BuildBasketButton";
import { listBaskets, listStockPool } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";

export const metadata: Metadata = { title: "Baskets" };
// The builder's stock picker needs live stocks before the page can render, so this page blocks on the server.
export const instant = false;

export default async function BasketsPage() {
  const [me, baskets, pool] = await Promise.all([getCurrentUser(), listBaskets(), listStockPool()]);
  return (
    <>
      <TopBar title="Baskets" flush />
      <MainAppBar flush title="Baskets" action={<BuildBasketButton pool={pool} />} />
      <BasketExplorer baskets={baskets} myHandle={me.handle} pool={pool} />
    </>
  );
}
