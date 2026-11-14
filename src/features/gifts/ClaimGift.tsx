"use client";

import { useRouter } from "next/navigation";
import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { errorMessage } from "@/api/client";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { TextButton } from "@/components/ui/TextButton";
import { EmptyState } from "@/components/data-display/EmptyState";
import { GiftCard } from "@/components/wallet/GiftCard";
import { useAuth } from "@/hooks/useAuth";
import { useFlow } from "@/hooks/useFlow";
import { isNotEligible } from "@/hooks/useSignedIn";
import { useToast } from "@/components/toasts/useToast";
import { formatUsdShort } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import { claimGift, declineGift } from "@/services/client/gifts";
import type { Gift } from "@/types/gift";
import type { AllocationItem } from "@/types/stock";

type ClaimGiftProps = {
  gift: Gift;
  items?: AllocationItem[];
};

export function ClaimGift({ gift, items }: ClaimGiftProps) {
  const flow = useFlow<"ready" | "claiming" | "claimed" | "asking" | "returning" | "returned">("ready");
  const toast = useToast();
  const { authenticated } = useAuth();
  const signIn = useSignInPrompt();
  const router = useRouter();

  async function claim() {
    if (!authenticated) return signIn();
    flow.setStep("claiming");
    try {
      await claimGift(gift.code);
      flow.setStep("claimed");
    } catch (error) {
      flow.reset();
      // Usually a first sign-in from this link: pick a handle and say where you live, then come back here to claim.
      if (isNotEligible(error)) return router.push(`/welcome?next=${encodeURIComponent(`/gift/${gift.code}`)}`);
      toast({ kind: "err", title: "Couldn’t claim this gift", description: errorMessage(error) });
    }
  }

  async function sendBack() {
    flow.setStep("returning");
    try {
      await declineGift(gift.code);
      flow.setStep("returned");
    } catch (error) {
      flow.reset();
      toast({ kind: "err", title: "Couldn’t return this gift", description: errorMessage(error) });
    }
  }

  const claimed = flow.is("claimed");
  if (flow.is("returned"))
    return (
      <div className="flex w-full max-w-110 flex-col gap-4">
        <EmptyState kind="ok" icon="gift" title="Gift returned" description={`${formatUsdShort(gift.amount)} went back to ${gift.from ? atHandle(gift.from) : "the sender"}. We let them know.`} actions={<ButtonLink href="/">Go to Home</ButtonLink>} />
      </div>
    );
  return (
    <div className="flex w-full max-w-110 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-small text-ink-2">{claimed ? "It’s yours" : "You got a gift"}</p>
        <h1 className="text-display">
          {formatUsdShort(gift.amount)} of {gift.basketName}
        </h1>
      </div>
      <div className="text-left">
        <GiftCard
          from={gift.from}
          amount={gift.amount}
          basketName={gift.basketName}
          items={items}
          message={gift.message}
          status={claimed ? "claimed" : "ready"}
          action={
            <Button variant="contrast" size="lg" icon="gift" loading={flow.is("claiming")} onClick={claim}>
              Claim gift
            </Button>
          }
        />
      </div>
      {claimed ? (
        <div className="flex flex-col gap-2.5 sm:flex-row sm:[&>*]:flex-1">
          <ButtonLink href="/portfolio" size="lg">Go to portfolio</ButtonLink>
          <ButtonLink href={`/baskets/${gift.basketId}`} size="lg" variant="tertiary">See what’s inside</ButtonLink>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <p className="text-small text-ink-2">Claiming sets up your wallet. It’s free.</p>
          {/* Stock tokens aren't available everywhere; someone who can't hold them returns the money instead of leaving it to expire. */}
          {!authenticated ? null : flow.is("asking") || flow.is("returning") ? (
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-small text-ink-2">Return this gift? {formatUsdShort(gift.amount)} goes back to {gift.from ? atHandle(gift.from) : "the sender"}.</span>
              <Button size="sm" variant="tertiary" loading={flow.is("returning")} onClick={sendBack}>Return it</Button>
              <TextButton onClick={() => flow.reset()}>Keep it</TextButton>
            </div>
          ) : (
            <TextButton className="self-start" onClick={() => flow.setStep("asking")}>Return it to {gift.from ? atHandle(gift.from) : "the sender"}</TextButton>
          )}
        </div>
      )}
    </div>
  );
}
