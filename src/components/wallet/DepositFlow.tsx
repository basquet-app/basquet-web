"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useContext, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { useFlow } from "@/hooks/useFlow";
import { SessionContext, useSignedIn } from "@/hooks/useSignedIn";
import { UsdcAddress } from "./UsdcAddress";

type DepositFlowProps = {
  children: (open: () => void) => ReactNode;
};

// Add funds: send USDC on Base to your wallet. Card and Apple Pay are off until they can happen inside Basquet.
export function DepositFlow({ children }: DepositFlowProps) {
  const flow = useFlow<"idle" | "open">("idle");
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();
  const { wallet } = useContext(SessionContext);
  const start = () => (signedIn ? flow.setStep("open") : signIn());

  return (
    <>
      {children(start)}
      <Dialog open={flow.is("open")} onClose={flow.reset} label="Add funds">
        <h2 className="text-status">Add funds</h2>
        <p className="text-center text-ink-2">It shows in your balance within a few minutes of arriving, and we’ll let you know.</p>
        <UsdcAddress wallet={wallet ?? null} />
      </Dialog>
    </>
  );
}
