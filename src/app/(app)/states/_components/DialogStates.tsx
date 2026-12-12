"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { DepositButton } from "@/components/wallet/DepositButton";
import { SessionExpiredDialog } from "@/features/auth/SessionExpiredDialog";
import { GiftSentDialog } from "@/features/gifts/GiftSentDialog";
import { BoughtDialog } from "@/features/trading/BoughtDialog";
import { ConfirmSellDialog } from "@/features/trading/ConfirmSellDialog";
import { OrderFailedDialog } from "@/features/trading/OrderFailedDialog";
import { ProcessingDialog } from "@/features/trading/ProcessingDialog";
import { SessionContext } from "@/hooks/useSignedIn";
import { StateSection } from "./StateSection";

type DialogKey = "bought" | "failed" | "processing" | "sell" | "session" | "gift";

const TRIGGERS: { key: DialogKey; label: string }[] = [
  { key: "bought", label: "Bought" },
  { key: "failed", label: "Order failed" },
  { key: "processing", label: "Processing" },
  { key: "sell", label: "Confirm sell" },
  { key: "session", label: "Session expired" },
  { key: "gift", label: "Gift sent" },
];

const ORDER = { basketName: "Chip Kings", amount: 25, stockCount: 2 };
const PREVIEW_SESSION = { signedIn: true, wallet: "0x8a3f1c2b9d4e5f60718293a4b5c6d7e8f9012345" };

export function DialogStates() {
  const [open, setOpen] = useState<DialogKey | null>(null);
  const close = () => setOpen(null);
  return (
    <StateSection title="Modals" hint="Esc or the backdrop closes them">
      <div className="flex flex-wrap gap-2.5">
        {TRIGGERS.map((t) => (
          <Button key={t.key} variant={t.key === "failed" ? "danger" : "tertiary"} onClick={() => setOpen(t.key)}>
            {t.label}
          </Button>
        ))}
        {/* As a signed-in person sees it, so the card and USDC tabs can be checked without an account. */}
        <SessionContext.Provider value={PREVIEW_SESSION}>
          <DepositButton />
        </SessionContext.Provider>
      </div>
      <BoughtDialog open={open === "bought"} onClose={close} {...ORDER} repeats="Monday" preview legs={[
        { ticker: "NVDA", amount: "15.00", price: "127.97", shares: "0.1172" },
        { ticker: "MU", amount: "10.00", price: "765.19", shares: "0.0131" },
      ]} />
      <OrderFailedDialog open={open === "failed"} onClose={close} onRetry={close} basketName={ORDER.basketName} amount={ORDER.amount} />
      <ProcessingDialog open={open === "processing"} onClose={close} {...ORDER} />
      <ConfirmSellDialog open={open === "sell"} onClose={close} onConfirm={close} basketName="Chip Kings" stockCount={6} proceeds={312.4} gain={37.4} />
      <SessionExpiredDialog open={open === "session"} onClose={close} email="nia@hey.com" />
      <GiftSentDialog open={open === "gift"} onClose={close} to="@leowatches" amount={25} basketName="Chip Kings" code="01JDEMOGIFTCODE0000000000" />
    </StateSection>
  );
}
