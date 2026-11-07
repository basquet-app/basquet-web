"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/toasts/useToast";
import { formatUsdShort } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { simulateRequest } from "@/lib/simulate";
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

  async function claim(g: ReceivedGift) {
    setClaiming(g.id);
    await simulateRequest();
    setClaiming(null);
    setClaimed(new Set(claimed).add(g.id));
    toast({ kind: "ok", title: `${g.basketName} is in your portfolio`, description: `${formatUsdShort(g.amount)} from ${atHandle(g.from.handle)}` });
  }

  return (
    <ul className="flex flex-col divide-y divide-line">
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
