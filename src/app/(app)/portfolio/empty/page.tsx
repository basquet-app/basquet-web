import type { Metadata } from "next";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { EmptyPortfolio } from "@/features/portfolio/EmptyPortfolio";
import { getBasketsByIds } from "@/services/catalog";

export const metadata: Metadata = { title: "Portfolio" };

export default async function EmptyPortfolioPage() {
  const suggestions = await getBasketsByIds(["chip-kings", "green-grid", "streaming-wars"]);
  return (
    <>
      <TopBar title="Portfolio" />
      <AppBar left={<h1 className="text-page">Portfolio</h1>} />
      <EmptyPortfolio suggestions={suggestions} />
    </>
  );
}
