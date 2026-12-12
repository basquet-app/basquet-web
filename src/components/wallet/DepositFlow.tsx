"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useContext, type ReactNode } from "react";
import { Dialog } from "@/components/dialogs/Dialog";
import { useToast } from "@/components/toasts/useToast";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { PRIVY_APP_ID } from "@/constants/env";
import { Icon } from "@/components/ui/Icon";
import { useFlow } from "@/hooks/useFlow";
import { SessionContext, useSignedIn } from "@/hooks/useSignedIn";
import { PrivyCardFunding } from "./PrivyCardFunding";
import { UsdcAddress } from "./UsdcAddress";

type DepositFlowProps = {
  children: (open: () => void) => ReactNode;
};

// Deposit kept to one job: send USDC on Base to your address (watched while open), or buy it with a card or Apple Pay
// through Privy's onramps.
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
        <div className="flex flex-col gap-1.5">
          <h2 className="text-status">Deposit</h2>
          {wallet && <p className="text-small text-ink-2">Send USDC on Base to this address. It arrives in about a minute.</p>}
        </div>
        <UsdcAddress wallet={wallet ?? null} open={flow.is("open")} />
        {!wallet ? (
          <ButtonLink href="/settings/help" variant="tertiary" onClick={flow.reset}>Get help</ButtonLink>
        ) : (
          <p className="flex items-center gap-1.5 text-caption text-ink-2">
            <Icon name="alert" size={14} className="text-down" />
            Other tokens or networks can be lost.
          </p>
        )}
        {wallet && PRIVY_APP_ID && <div className="flex w-full items-center gap-3 text-caption text-ink-3">
          <span className="h-px flex-1 bg-line" />
          or
          <span className="h-px flex-1 bg-line" />
        </div>}
        <PrivyCardFunding wallet={wallet ?? null} beforeOpen={flow.reset} onStarted={cardStarted} />
      </Dialog>
    </>
  );
}
