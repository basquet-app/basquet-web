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
import { claimGift } from "@/services/client/gifts";
import type { ReceivedGift } from "@/types/gift";
import { useClaimOrder } from "./useClaimOrder";
import { GiftRow } from "./GiftRow";

type ReceivedGiftsProps = {
  gifts: ReceivedGift[];
};

// Gifts people sent you; unclaimed ones can be claimed right here.
export function ReceivedGifts({ gifts }: ReceivedGiftsProps) {
  return (
    <ul className="flex flex-col">
      {gifts.map((gift) => <ReceivedGiftRow key={gift.id} gift={gift} />)}
    </ul>
  );
}

function ReceivedGiftRow({ gift }: { gift: ReceivedGift }) {
  const { order, setOrder } = useClaimOrder();
  const [claiming, setClaiming] = useState(false);
  const toast = useToast();
  const router = useRouter();
  const done = gift.status === "claimed" || !!order;

  async function claim() {
    setClaiming(true);
    try {
      const placed = await claimGift(gift.code);
      setOrder(placed);
      toast({ kind: "ok", title: "Gift claimed", description: `${formatUsdShort(gift.amount)} from ${atHandle(gift.from.handle)}` });
      router.refresh();
    } catch (error) {
      toast(isNotEligible(error) ? { kind: "err", ...NOT_ELIGIBLE } : { kind: "err", title: "Couldn’t claim this gift", description: errorMessage(error) });
    } finally {
      setClaiming(false);
    }
  }

  return (
    <GiftRow
      person={gift.from}
      headline={`${gift.from.name.split(" ")[0]} sent you`}
      basketName={gift.basketName}
      items={gift.items}
      when={gift.when}
      txHash={gift.txHash ?? (order?.status === "filled" ? order.txHash : null)}
      amount={gift.amount}
      value={done ? (gift.value ?? gift.amount) : undefined}
      action={done ? null : <Button size="sm" loading={claiming} onClick={claim}>Claim</Button>}
    />
  );
}
