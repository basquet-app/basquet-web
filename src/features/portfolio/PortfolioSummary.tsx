import type { ReactNode } from "react";
import { PortfolioHeader } from "@/components/wallet/PortfolioHeader";

type PortfolioSummaryProps = {
  value: number;
  change: number;
  changePct: number;
  actions: ReactNode;
  /** A full-width line under the total, e.g. today's movers. */
  below?: ReactNode;
};

// Open header, no card: the number is the hero, actions sit level with it on the right, extras run underneath.
export function PortfolioSummary({ value, change, changePct, actions, below }: PortfolioSummaryProps) {
  return (
    <section className="flex flex-col gap-5 pt-2 pb-1">
      <div className="flex items-end justify-between gap-4">
        <PortfolioHeader label="Total value" value={value} change={change} changePct={changePct} />
        <div className="flex flex-none gap-2.5">{actions}</div>
      </div>
      {below}
    </section>
  );
}
