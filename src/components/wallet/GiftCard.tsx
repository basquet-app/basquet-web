import type { ReactNode } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { Spheres } from "@/components/market/Spheres";
import { Money } from "@/components/ui/Money";
import { atHandle } from "@/lib/identity";
import type { GiftStatus } from "@/types/gift";
import type { AllocationItem } from "@/types/stock";

type GiftCardProps = {
  from: string;
  to?: string;
  amount: number;
  basketName: string;
  items?: AllocationItem[];
  message?: string;
  status: GiftStatus;
  eyebrow?: string;
  action?: ReactNode;
};

const STATUS: Record<GiftStatus, string> = { ready: "", pending: "Waiting to be claimed", claimed: "Claimed ✓" };

export function GiftCard({ from, to, amount, basketName, items, message, status, eyebrow = "A gift for you", action }: GiftCardProps) {
  return (
    <article className="tone-accent flex flex-col gap-4 rounded-lg p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 text-control text-ink-2">
        <span className="flex items-center gap-2 font-medium">
          <LogoMark className="size-6" />
          {eyebrow}
        </span>
        <span>{to ? `For ${atHandle(to)}` : `From ${atHandle(from)}`}</span>
      </div>
      <div>
        <p className="text-page-lg tabular-nums">
          <Money value={amount} />
        </p>
        <div className="mt-1 flex items-center gap-2 font-semibold">
          {items ? <Spheres items={items} size={24} /> : null}
          <span>{basketName}</span>
        </div>
      </div>
      {message ? <p className="text-ink-2">“{message}”</p> : null}
      {status === "ready" ? action : <span className="text-small font-medium text-ink-2">{STATUS[status]}</span>}
    </article>
  );
}
