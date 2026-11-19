"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useContext, useState, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { SegmentedControl } from "@/components/forms/SegmentedControl";
import { useToast } from "@/components/toasts/useToast";
import { PRIVY_APP_ID } from "@/constants/env";
import { useFlow } from "@/hooks/useFlow";
import { SessionContext, useSignedIn } from "@/hooks/useSignedIn";
import { PrivyCardFunding } from "./PrivyCardFunding";
import { UsdcAddress } from "./UsdcAddress";

type DepositFlowProps = {
  children: (open: () => void) => ReactNode;
};

const WAYS = [
  { value: "card", label: "Card", icon: "card" as const },
  { value: "usdc", label: "USDC on Base", icon: "wallet" as const },
];

// Deposit: pay by card, Apple Pay or Google Pay through Privy's onramps (MoonPay, Stripe), or send USDC on Base to your wallet.
export function DepositFlow({ children }: DepositFlowProps) {
  const flow = useFlow<"idle" | "open">("idle");
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();
  const { wallet } = useContext(SessionContext);
  const [way, setWay] = useState("card");
  const toast = useToast();
  const start = () => (signedIn ? flow.setStep("open") : signIn());
  // Card needs Privy (no keys in local dev) and a wallet to send the USDC to.
  const card = !!PRIVY_APP_ID && !!wallet;
  const cardStarted = () => toast({ kind: "ok", title: "Payment sent", description: "Your balance updates when the USDC arrives. We’ll let you know." });

  return (
    <>
      {children(start)}
      <Dialog open={flow.is("open")} onClose={flow.reset} label="Deposit">
        <h2 className="text-status">Deposit</h2>
        {card ? <SegmentedControl label="How to deposit" block options={WAYS} value={way} onChange={setWay} className="w-full" /> : null}
        {card && way === "card" ? (
          <>
            <p className="text-center text-ink-2">Buy USDC with a card, Apple Pay or Google Pay. It lands in your wallet a few minutes after you pay.</p>
            <PrivyCardFunding wallet={wallet ?? null} beforeOpen={flow.reset} onStarted={cardStarted} />
          </>
        ) : (
          <>
            <p className="text-center text-ink-2">It shows in your balance a few minutes after it arrives. We’ll let you know.</p>
            <UsdcAddress wallet={wallet ?? null} />
          </>
        )}
      </Dialog>
    </>
  );
}
