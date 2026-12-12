"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { ApiError, errorMessage } from "@/api/client";
import { Button } from "@/components/ui/Button";
import { ExplorerLink } from "@/features/activity/ExplorerLink";
import { GiftCard } from "@/components/wallet/GiftCard";
import { OrderSplit } from "@/features/trading/OrderSplit";
import { useAuth } from "@/hooks/useAuth";
import { useFlow } from "@/hooks/useFlow";
import { isNotEligible } from "@/hooks/useSignedIn";
import { useToast } from "@/components/toasts/useToast";
import { formatUsdShort } from "@/lib/format";
import { claimGift } from "@/services/client/gifts";
import { useClaimOrder } from "./useClaimOrder";
import { GiftMotion } from "./GiftMotion";
import { GetTheApp } from "./GetTheApp";
import { GiftClaimedNext } from "./GiftClaimedNext";
import type { Basket } from "@/types/basket";
import type { Gift } from "@/types/gift";
import type { AllocationItem } from "@/types/stock";

type ClaimGiftProps = {
  gift: Gift;
  preview?: boolean;
  items?: AllocationItem[];
  basket?: Basket;
};

export function ClaimGift({ gift, items, basket, preview }: ClaimGiftProps) {
  const flow = useFlow<"ready" | "claiming" | "claimed">("ready");
  const toast = useToast();
  const { authenticated, logout } = useAuth();
  const { order, setOrder } = useClaimOrder();
  // An email gift opened while signed in with another address: shown on the page, not as a passing toast.
  const [wrongEmail, setWrongEmail] = useState<string | null>(null);
  const signIn = useSignInPrompt();
  const router = useRouter();

  async function claim() {
    if (preview) return flow.setStep("claimed");
    if (!authenticated) return signIn();
    flow.setStep("claiming");
    try {
      setOrder(await claimGift(gift.code));
      flow.setStep("claimed");
    } catch (error) {
      flow.reset();
      // Usually a first sign-in from this link: pick a handle and say where you live, then come back here to claim.
      if (isNotEligible(error)) return router.push(`/welcome?next=${encodeURIComponent(`/gift/${gift.code}`)}`);
      if (error instanceof ApiError && error.code === "wrong_email") return setWrongEmail(error.message);
      toast({ kind: "err", title: "Couldn’t claim this gift", description: errorMessage(error) });
    }
  }

  const claimed = flow.is("claimed");
  const settling = claimed && !preview && order?.status !== "filled";
  if (order?.status === "failed") {
    return <p role="alert">The gift purchase didn’t go through. Check Activity for details.</p>;
  }
  return (
    <div className="flex w-full max-w-110 flex-col gap-4">
      {preview && <p className="text-small font-medium text-lime">Demo gift · No funds will move</p>}
      {claimed && !settling && <GiftMotion opened />}
      <div className="flex flex-col gap-1">
        <p className="text-small text-ink-2">{settling ? "On its way" : claimed ? "It’s yours" : "You got a gift"}</p>
        <h1 className="text-display">
          {formatUsdShort(gift.amount)} of {gift.basketName}
        </h1>
      </div>
      {claimed || preview ? null : <GetTheApp code={gift.code} />}
      <div className="text-left">
        <GiftCard
          from={gift.from}
          amount={gift.amount}
          basketName={gift.basketName}
          items={items}
          message={gift.message}
          status={settling ? "pending" : claimed ? "claimed" : "ready"}
          action={
            // No trading approval: the gift is bought from the sender's wallet and only delivered to yours.
            <Button variant="contrast" size="lg" icon="gift" loading={flow.is("claiming")} onClick={claim}>
              Claim gift
            </Button>
          }
        />
      </div>
      {order?.status === "filled" && <ExplorerLink hash={order.txHash} size="sm" />}
      {claimed ? (
        preview ? <p role="status">Demo claim complete. Your portfolio hasn’t changed.</p> : <GiftClaimedNext basketId={gift.basketId} settling={settling} />
      ) : wrongEmail ? (
        <div role="alert" className="flex flex-col gap-2.5">
          <p className="text-small text-down">{wrongEmail}</p>
          <Button size="lg" variant="tertiary" onClick={() => logout(`/gift/${gift.code}`)}>
            Sign in with another email
          </Button>
        </div>
      ) : (
        <>
          {basket ? <OrderSplit basket={basket} amount={gift.amount} payer={gift.from} /> : null}
          {!preview && <p className="text-small text-ink-2">Real tokenized stocks, bought for you in your own wallet when you claim. Claiming sets up your wallet. It’s free.</p>}
        </>
      )}
    </div>
  );
}
