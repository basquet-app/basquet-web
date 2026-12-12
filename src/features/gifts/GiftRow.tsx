import { ExplorerLink } from "@/features/activity/ExplorerLink";
import type { ReactNode } from "react";
import { Spheres } from "@/components/market/Spheres";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/cn";
import { formatPct, formatUsd, formatUsdShort } from "@/lib/format";
import type { Person } from "@/types/person";
import type { AllocationItem } from "@/types/stock";

type GiftRowProps = {
  person: Person;
  /** "Rohan sent you" or "You sent Leo". */
  headline: string;
  basketName: string;
  items?: AllocationItem[];
  when: string;
  txHash?: string | null;
  amount: number;
  value?: number;
  /** Shown under the amount when there's no value yet, e.g. "Waiting · 29 days left". */
  pendingNote?: string;
  /** Button for what to do next; rows without one show "Claimed" in the same slot so columns line up. */
  action?: ReactNode;
};

// One gift in the history: who, which basket, and how it's doing since.
export function GiftRow({ person, headline, basketName, items, when, txHash, amount, value, pendingNote, action }: GiftRowProps) {
  const gain = value != null ? ((value - amount) / amount) * 100 : null;
  return (
    <li className="divider-inset-13 flex items-center gap-3 py-3.5">
      <Avatar name={person.name} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-control font-semibold">{headline}</span>
        <span className="mt-0.5 flex min-w-0 items-center gap-1.5 text-small text-ink-2">
          {items ? <Spheres items={items} size={20} /> : null}
          <span className="truncate">
            {basketName} · {when}
          </span>
        </span>
        <ExplorerLink hash={txHash} size="inline" />
      </span>
      <span className="flex flex-none flex-col items-end">
        <span className="text-control font-semibold tabular-nums">{formatUsdShort(amount)}</span>
        {gain != null ? (
          <span className={cn("text-small font-medium tabular-nums", gain >= 0 ? "text-up" : "text-down")}>
            {formatPct(gain, 1)} · {formatUsd(value ?? amount)}
          </span>
        ) : pendingNote ? (
          <span className="text-small text-ink-3">{pendingNote}</span>
        ) : null}
      </span>
      <span className="flex w-22 flex-none justify-end">{action ?? <span className="text-small font-medium text-ink-3">Claimed</span>}</span>
    </li>
  );
}
