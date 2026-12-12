"use client";

import { EyeIcon } from "@/components/ui/EyeIcon";
import { useBalanceVisibility } from "@/hooks/useBalanceVisibility";
import { BalanceChange } from "./BalanceChange";
import { PrivateMoney } from "./PrivateMoney";

type PortfolioHeaderProps = {
  label?: string;
  value: number;
  change?: number;
  changePct?: number;
};

export function PortfolioHeader({ label = "Total balance", value, change, changePct }: PortfolioHeaderProps) {
  const { hidden, toggle } = useBalanceVisibility();
  return (
    <div className="flex min-w-0 flex-col gap-2">
      <div className="flex items-center gap-2 text-control font-medium text-ink-2">
        {label}
        <button
          type="button"
          aria-label={hidden ? "Show balance" : "Hide balance"}
          aria-pressed={hidden}
          onClick={toggle}
          className="grid size-8 place-items-center rounded-full text-ink-2 transition-colors hover:bg-glass-2 hover:text-ink focus-ring"
        >
          <EyeIcon closed={hidden} />
        </button>
      </div>
      <p className="balance-number tabular-nums">
        <PrivateMoney value={value} />
      </p>
      {changePct != null ? (
        // All time: the gain on baskets you hold plus what your sales made, against everything you have bought.
        <BalanceChange value={changePct} amount={change ?? 0} period="all time" />
      ) : null}
    </div>
  );
}
