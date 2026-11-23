"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { ApiError, errorMessage } from "@/api/client";
import { Button } from "@/components/ui/Button";
import { GiftCard } from "@/components/wallet/GiftCard";
import { OrderSplit } from "@/features/trading/OrderSplit";
import { TurnOnTrading } from "@/features/trading/TurnOnTrading";
import { useAuth } from "@/hooks/useAuth";
import { useFlow } from "@/hooks/useFlow";
import { isNotEligible, useTradingOff } from "@/hooks/useSignedIn";
import { useToast } from "@/components/toasts/useToast";
import { formatUsdShort } from "@/lib/format";
import { claimGift } from "@/services/client/gifts";
import { GetTheApp } from "./GetTheApp";
import { GiftClaimedNext } from "./GiftClaimedNext";
import type { Basket } from "@/types/basket";
import type { Gift } from "@/types/gift";
import type { AllocationItem } from "@/types/stock";

type ClaimGiftProps = {
  gift: Gift;
  items?: AllocationItem[];
  basket?: Basket;
};

export function ClaimGift({ gift, items, basket }: ClaimGiftProps) {
  const flow = useFlow<"ready" | "claiming" | "claimed" | "settling">("ready");
  const toast = useToast();
  const { authenticated, logout } = useAuth();
  const tradingOff = useTradingOff();
  // An email gift opened while signed in with another address: shown on the page, not as a passing toast.
  const [wrongEmail, setWrongEmail] = useState<string | null>(null);
  const signIn = useSignInPrompt();
  const router = useRouter();

  async function claim() {
    if (!authenticated) return signIn();
    flow.setStep("claiming");
    try {
      const order = await claimGift(gift.code);
      // The buy settles in the background; until it fills, say it's on its way rather than already in the portfolio.
      flow.setStep(order.status === "filled" ? "claimed" : "settling");
    } catch (error) {
      flow.reset();
      // Usually a first sign-in from this link: pick a handle and say where you live, then come back here to claim.
      if (isNotEligible(error)) return router.push(`/welcome?next=${encodeURIComponent(`/gift/${gift.code}`)}`);
      if (error instanceof ApiError && error.code === "wrong_email") return setWrongEmail(error.message);
      toast({ kind: "err", title: "Couldn’t claim this gift", description: errorMessage(error) });
    }
  }

  const claimed = flow.is("claimed") || flow.is("settling");
  return (
    <div className="flex w-full max-w-110 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-small text-ink-2">{claimed ? "It’s yours" : "You got a gift"}</p>
        <h1 className="text-display">
          {formatUsdShort(gift.amount)} of {gift.basketName}
        </h1>
      </div>
      {claimed ? null : <GetTheApp code={gift.code} />}
      <div className="text-left">
        <GiftCard
          from={gift.from}
          amount={gift.amount}
          basketName={gift.basketName}
          items={items}
          message={gift.message}
          status={claimed ? "claimed" : "ready"}
          action={
            // Claiming buys stocks from your wallet, so until the one-time approval it's asked for under the card instead.
            tradingOff ? null : (
              <Button variant="contrast" size="lg" icon="gift" loading={flow.is("claiming")} onClick={claim}>
                Claim gift
              </Button>
            )
          }
        />
      </div>
      {claimed ? (
        <GiftClaimedNext basketId={gift.basketId} settling={flow.is("settling")} />
      ) : wrongEmail ? (
        <div role="alert" className="flex flex-col gap-2.5">
          <p className="text-small text-down">{wrongEmail}</p>
          <Button size="lg" variant="tertiary" onClick={() => logout(`/gift/${gift.code}`)}>
            Sign in with another email
          </Button>
        </div>
      ) : (
        <>
          {tradingOff ? <TurnOnTrading wallet={tradingOff.wallet} /> : null}
          {basket ? <OrderSplit basket={basket} amount={gift.amount} payer={gift.from} /> : null}
          <p className="text-small text-ink-2">Real tokenized stocks, bought for you in your own wallet when you claim. Claiming sets up your wallet. It’s free.</p>
        </>
      )}
    </div>
  );
}
