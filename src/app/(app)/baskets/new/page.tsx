import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { BasketBuilder } from "@/features/builder/BasketBuilder";
import { getBuilderSeed } from "@/services/catalog";

export const metadata: Metadata = { title: "Build a basket" };

export default async function NewBasketPage() {
  const seed = await getBuilderSeed();
  return (
    <>
      <TopBar title="New basket" />
      <AppBar left={<BackButton href="/baskets" />} title="New basket" />
      <BasketBuilder
        results={seed.results}
        tags={seed.tags}
        names={seed.names}
        initialDraft={{ name: "AI Picks & Shovels", description: "The chips, clouds and power behind every model.", isPublic: true, items: seed.items }}
      />
    </>
  );
}
