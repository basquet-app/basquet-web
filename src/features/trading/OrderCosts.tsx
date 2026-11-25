import { DetailRows } from "@/components/dialogs/DetailRows";
import { NO_NETWORK_FEE, PRICE_LIMIT_NOTE } from "@/constants/order-copy";
import { formatUsd } from "@/lib/format";

// What the order costs before you confirm: the network fee, the total, and how the price is set.
export function OrderCosts({ amount, sell }: { amount: number; sell?: boolean }) {
  return (
    <div className="flex w-full flex-col gap-2.5">
      <DetailRows
        rows={[
          { label: "Network fee", value: NO_NETWORK_FEE },
          { label: sell ? "You get about" : "Total", value: formatUsd(amount) },
        ]}
      />
      <p className="px-2 text-center text-caption text-ink-3">{PRICE_LIMIT_NOTE}</p>
    </div>
  );
}
