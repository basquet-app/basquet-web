import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { EmptyPortfolio } from "@/features/portfolio/EmptyPortfolio";
import { getBasketsByIds } from "@/services/catalog";

export const metadata: Metadata = { title: "Portfolio" };

// A preview of the empty Portfolio for design work: local only, never on the live site.
export default async function EmptyPortfolioPage() {
  if (process.env.NODE_ENV === "production") notFound();
  const suggestions = await getBasketsByIds(["moonshots", "ai-cloud", "big-tech"]);
  return (
    <>
      <TopBar title="Portfolio" />
      <AppBar left={<h1 className="text-page">Portfolio</h1>} />
      <EmptyPortfolio suggestions={suggestions} />
    </>
  );
}
