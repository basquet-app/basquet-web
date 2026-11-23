import { Kicker } from "@/components/ui/Kicker";
import { formatUsdShort } from "@/lib/format";
import { giftTotals } from "@/lib/gift-totals";

type GiftTotalsProps = { sent: { amount: number }[]; received: { amount: number }[] };

// What you've given and what you've been given, side by side.
export function GiftTotals({ sent, received }: GiftTotalsProps) {
  const sides = [
    { side: "Sent", ...giftTotals(sent) },
    { side: "Received", ...giftTotals(received) },
  ];
  return (
    <dl className="grid grid-cols-2 gap-6">
      {sides.map((s) => (
        <div key={s.side} className="flex flex-col gap-0.5">
          <dt>
            <Kicker>{s.side}</Kicker>
          </dt>
          <dd className="text-heading tabular-nums">{formatUsdShort(s.total)}</dd>
          <dd className="text-small text-ink-3">{s.count}</dd>
        </div>
      ))}
    </dl>
  );
}
