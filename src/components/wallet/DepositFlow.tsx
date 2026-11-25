"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useContext, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { useToast } from "@/components/toasts/useToast";
import { useFlow } from "@/hooks/useFlow";
import { SessionContext, useSignedIn } from "@/hooks/useSignedIn";
import { DepositBalance } from "./DepositBalance";
import { DepositSteps } from "./DepositSteps";
import { PrivyCardFunding } from "./PrivyCardFunding";
import { UsdcAddress } from "./UsdcAddress";

type DepositFlowProps = {
  children: (open: () => void) => ReactNode;
};

// Deposit, like the app: your balance (watched while open), your address and how a transfer works, then card or Apple Pay
// through Privy's onramps for people with no USDC yet.
export function DepositFlow({ children }: DepositFlowProps) {
  const flow = useFlow<"idle" | "open">("idle");
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();
  const { wallet } = useContext(SessionContext);
  const toast = useToast();
  const start = () => (signedIn ? flow.setStep("open") : signIn());
  const cardStarted = () => toast({ kind: "ok", title: "Payment sent", description: "Your balance updates when the USDC arrives. We’ll let you know." });

  return (
    <>
      {children(start)}
      <Dialog open={flow.is("open")} onClose={flow.reset} label="Deposit">
        <h2 className="text-status">Deposit</h2>
        <DepositBalance open={flow.is("open")} />
        <UsdcAddress wallet={wallet ?? null} open={flow.is("open")} />
        <DepositSteps />
        <div className="flex w-full flex-col gap-2.5 border-t border-line pt-5 text-left">
          <p className="text-small text-ink-2">No USDC yet?</p>
          <PrivyCardFunding wallet={wallet ?? null} beforeOpen={flow.reset} onStarted={cardStarted} />
        </div>
      </Dialog>
    </>
  );
}
