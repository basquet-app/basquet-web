import { StockIcon } from "@/components/market/StockIcon";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Stock } from "@/types/stock";

type PickRowProps = {
  stock: Stock;
  on: boolean;
  disabled: boolean;
  onToggle: () => void;
};

// One stock in the picker: tap anywhere on the row to add or remove it.
export function PickRow({ stock, on, disabled, onToggle }: PickRowProps) {
  return (
    <li>
      <button
        type="button"
        role="checkbox"
        aria-checked={on}
        disabled={disabled}
        onClick={onToggle}
        className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-left transition-colors hover:bg-glass focus-ring disabled:opacity-40 disabled:hover:bg-transparent"
      >
        <StockIcon ticker={stock.ticker} color={stock.color} size={36} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-control font-semibold">{stock.name}</span>
          <span className="block text-small font-semibold tracking-ticker text-ink-3">{stock.ticker}</span>
        </span>
        <span aria-hidden className={cn("grid size-5.5 flex-none place-items-center rounded-full transition-colors", on ? "bg-lime text-on-lime" : "border border-ink-3")}>
          {on ? <Icon name="check" size={13} strokeWidth={2.75} /> : null}
        </span>
      </button>
    </li>
  );
}
