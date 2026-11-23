"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useContext, useEffect, useState, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { useToast } from "@/components/toasts/useToast";
import { useFlow } from "@/hooks/useFlow";
import { SessionContext, useSignedIn } from "@/hooks/useSignedIn";
import { onrampLimits, type OnrampLimits } from "@/services/client/onramp";
import { CardDeposit } from "./CardDeposit";
import { Spinner } from "@/components/ui/Spinner";
import { PrivyCardFunding } from "./PrivyCardFunding";
import { UsdcAddress } from "./UsdcAddress";

type DepositFlowProps = {
  children: (open: () => void) => ReactNode;
};

const WAYS = [
  { value: "card", label: "Card", icon: "card" as const },
  { value: "usdc", label: "USDC on Base", icon: "wallet" as const },
];

// Deposit: pay by card through Coinbase (when it's on) or Privy's onramps (MoonPay, Stripe), or send USDC on Base to your wallet.
export function DepositFlow({ children }: DepositFlowProps) {
  const flow = useFlow<"idle" | "open">("idle");
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();
  const { wallet } = useContext(SessionContext);
  const [limits, setLimits] = useState<OnrampLimits | null>(null);
  const [way, setWay] = useState("card");
  const toast = useToast();
  const start = () => (signedIn ? flow.setStep("open") : signIn());
  const card = !!limits?.available;

  // Read early (it's one cached call), so the dialog opens on the right tab instead of flashing the USDC address first.
  useEffect(() => {
    if (signedIn && !limits) onrampLimits().then(setLimits);
  }, [signedIn, limits]);

  function started() {
    flow.reset();
    toast({ kind: "ok", title: "Finish paying on Coinbase", description: "Your balance updates when the USDC arrives. We’ll let you know." });
  }

  const cardStarted = () => toast({ kind: "ok", title: "Payment sent", description: "Your balance updates when the USDC arrives. We’ll let you know." });

  return (
    <>
      {children(start)}
      <Dialog open={flow.is("open")} onClose={flow.reset} label="Deposit">
        <h2 className="text-status">Deposit</h2>
        {card ? <SegmentedControl label="How to deposit" block options={WAYS} value={way} onChange={setWay} className="w-full" /> : null}
        {!limits ? (
          <div role="status" className="grid h-60 w-full place-items-center">
            <Spinner className="size-6 text-ink-3" />
            <span className="sr-only">Loading deposit options</span>
          </div>
        ) : card && way === "card" ? (
          <CardDeposit maxUsd={limits.maxUsd} onStarted={started} />
        ) : (
          <>
            {card ? null : <PrivyCardFunding wallet={wallet ?? null} beforeOpen={flow.reset} onStarted={cardStarted} />}
            <p className="text-center text-ink-2">It shows in your balance a few minutes after it arrives. We’ll let you know.</p>
            <UsdcAddress wallet={wallet ?? null} open={flow.is("open")} />
          </>
        )}
      </Dialog>
    </>
  );
}
