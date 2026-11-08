import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { MainAppBar } from "@/components/navigation/MainAppBar";
import { BasketExplorer } from "@/features/baskets/BasketExplorer";
import { BuildBasketButton } from "@/features/builder/BuildBasketButton";
import { getBuilderSeed, listBaskets } from "@/services/catalog";
import { getCurrentUser } from "@/services/session";

export const metadata: Metadata = { title: "Baskets" };

export default async function BasketsPage() {
  const [me, baskets, seed] = await Promise.all([getCurrentUser(), listBaskets(), getBuilderSeed()]);
  return (
    <>
      <TopBar title="Baskets" flush />
      <MainAppBar flush title="Baskets" action={<BuildBasketButton seed={seed} />} />
      <BasketExplorer baskets={baskets} myHandle={me.handle} builderSeed={seed} />
    </>
  );
}
