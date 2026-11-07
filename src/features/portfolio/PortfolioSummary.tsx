import type { ReactNode } from "react";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";

type PortfolioSummaryProps = {
  value: number;
  change: number;
  changePct: number;
  actions: ReactNode;
};

// Open header, no card: the number is the hero, actions sit on its baseline.
export function PortfolioSummary({ value, change, changePct, actions }: PortfolioSummaryProps) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-4 pt-2 pb-1">
      <PortfolioHeader label="Total value" value={value} change={change} changePct={changePct} />
      <div className="flex flex-wrap gap-2.5">{actions}</div>
    </section>
  );
}
