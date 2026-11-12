"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorMessage } from "@/api/client";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/toasts/useToast";
import { formatUsdShort } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { NOT_ELIGIBLE } from "@/constants/copy";
import { isNotEligible } from "@/hooks/useSignedIn";
import { useTradingGate } from "@/features/trading/trading-gate-context";
import { claimGift } from "@/services/client/gifts";
import type { ReceivedGift } from "@/types/gift";
import { GiftRow } from "./GiftRow";

type ReceivedGiftsProps = {
  gifts: ReceivedGift[];
};

// Gifts people sent you; unclaimed ones can be claimed right here.
export function ReceivedGifts({ gifts }: ReceivedGiftsProps) {
  const [claimed, setClaimed] = useState(() => new Set(gifts.filter((g) => g.status === "claimed").map((g) => g.id)));
  const [claiming, setClaiming] = useState<string | null>(null);
  const toast = useToast();
  const router = useRouter();
  const allowed = useTradingGate();

  async function claim(g: ReceivedGift) {
    if (!allowed()) return;
    setClaiming(g.id);
    try {
      await claimGift(g.code);
      setClaimed(new Set(claimed).add(g.id));
      toast({ kind: "ok", title: `${g.basketName} is in your portfolio`, description: `${formatUsdShort(g.amount)} from ${atHandle(g.from.handle)}` });
      router.refresh();
    } catch (error) {
      toast(isNotEligible(error) ? { kind: "err", ...NOT_ELIGIBLE } : { kind: "err", title: "Couldn’t claim this gift", description: errorMessage(error) });
    } finally {
      setClaiming(null);
    }
  }

  return (
    <ul className="flex flex-col">
      {gifts.map((g) => {
        const done = claimed.has(g.id);
        return (
          <GiftRow
            key={g.id}
            person={g.from}
            headline={`${g.from.name.split(" ")[0]} sent you`}
            basketName={g.basketName}
            items={g.items}
            when={g.when}
            amount={g.amount}
            value={done ? (g.value ?? g.amount) : undefined}
            action={
              done ? null : (
                <Button size="sm" loading={claiming === g.id} onClick={() => claim(g)}>
                  Claim
                </Button>
              )
            }
          />
        );
      })}
    </ul>
  );
}
