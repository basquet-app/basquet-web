import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopBar } from "@/components/navigation/TopBar";
import { AppBar } from "@/components/navigation/AppBar";
import { EmptyPortfolio } from "@/features/portfolio/EmptyPortfolio";
import { APP_ENV } from "@/constants/env";
import { getBasketsByIds } from "@/services/catalog";

export const metadata: Metadata = { title: "Portfolio" };

export default async function EmptyPortfolioPage() {
  // A showcase of demo screens, for development only.
  if (APP_ENV === "production") notFound();
  const suggestions = await getBasketsByIds(["moonshots", "ai-cloud", "big-tech"]);
  return (
    <>
      <TopBar title="Portfolio" />
      <AppBar left={<h1 className="text-page">Portfolio</h1>} />
      <EmptyPortfolio suggestions={suggestions} />
    </>
  );
}
