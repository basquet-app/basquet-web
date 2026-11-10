import type { ReactNode } from "react";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";

type PortfolioSummaryProps = {
  value: number;
  change: number;
  changePct: number;
  actions: ReactNode;
  /** A line under the change, e.g. today's movers. */
  below?: ReactNode;
};

// Open header, no card: the number is the hero, actions sit on its baseline.
export function PortfolioSummary({ value, change, changePct, actions, below }: PortfolioSummaryProps) {
  return (
    <section className="flex flex-wrap items-end justify-between gap-4 pt-2 pb-1">
      <div className="flex flex-col gap-4">
        <PortfolioHeader label="Total value" value={value} change={change} changePct={changePct} />
        {below}
      </div>
      <div className="flex flex-wrap gap-2.5">{actions}</div>
    </section>
  );
}
