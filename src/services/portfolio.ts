import { EXPOSURE, HOLDINGS, PORTFOLIO, PORTFOLIO_SERIES } from "@/data/portfolio";
import type { Portfolio } from "@/types/portfolio";

export async function getPortfolio(): Promise<Portfolio> {
  return PORTFOLIO;
}

export async function getEmptyPortfolio(): Promise<Portfolio> {
  return { ...PORTFOLIO, value: 0, change: 0, changePct: 0, positions: [], activity: [], recurring: [] };
}

export async function getExposure() {
  return EXPOSURE;
}

export function getPortfolioSeries() {
  return PORTFOLIO_SERIES;
}

export async function getHoldings() {
  return HOLDINGS;
}
