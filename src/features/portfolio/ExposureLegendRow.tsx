import { StockIcon } from "@/components/market/StockIcon";
import { STOCK_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import type { StockColor } from "@/types/stock";
import { MoreBadge } from "./MoreBadge";

type ExposureLegendRowProps = {
  label: string;
  weight: number;
  color: StockColor;
  /** Set on the grouped tail row: how many stocks it stands for. */
  rest?: number;
  active: boolean;
  muted: boolean;
  onClick: () => void;
};

export function ExposureLegendRow({ label, weight, color, rest, active, muted, onClick }: ExposureLegendRowProps) {
  const name = rest == null ? label : `${rest} more`;
  return (
    <li>
      <button
        type="button"
        aria-pressed={active}
        onClick={onClick}
        className={cn("flex w-full items-center gap-1.5 rounded-sm px-1 py-1.5 text-left transition-[background-color,opacity] hover:bg-glass-2 focus-ring", active && "bg-glass-2", muted && "opacity-40")}
      >
        <span className={cn("hidden size-2 flex-none @min-[365px]:block rounded-full", STOCK_FILL[color])} />
        {rest == null ? <StockIcon ticker={label} color={color} size={24} /> : <MoreBadge count={rest} size="sm" />}
        <span className="min-w-0 flex-1 text-small wrap-anywhere font-semibold tracking-ticker">{name}</span>
        <span className="text-control font-medium tabular-nums">{weight}%</span>
      </button>
    </li>
  );
}
