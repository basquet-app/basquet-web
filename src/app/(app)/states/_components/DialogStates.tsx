"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { DepositButton } from "@/components/wallet/DepositButton";
import { PaymentFailedDialog } from "@/components/wallet/PaymentFailedDialog";
import { SessionExpiredDialog } from "@/features/auth/SessionExpiredDialog";
import { GiftSentDialog } from "@/features/gifts/GiftSentDialog";
import { BoughtDialog } from "@/features/trading/BoughtDialog";
import { ConfirmSellDialog } from "@/features/trading/ConfirmSellDialog";
import { OrderFailedDialog } from "@/features/trading/OrderFailedDialog";
import { ProcessingDialog } from "@/features/trading/ProcessingDialog";
import { StateSection } from "./StateSection";

type DialogKey = "bought" | "failed" | "processing" | "sell" | "session" | "gift" | "payment";

const TRIGGERS: { key: DialogKey; label: string }[] = [
  { key: "bought", label: "Bought" },
  { key: "failed", label: "Order failed" },
  { key: "processing", label: "Processing" },
  { key: "sell", label: "Confirm sell" },
  { key: "session", label: "Session expired" },
  { key: "gift", label: "Gift sent" },
  { key: "payment", label: "Payment failed" },
];

const ORDER = { basketName: "Chip Kings", amount: 25, stockCount: 6 };

export function DialogStates() {
  const [open, setOpen] = useState<DialogKey | null>(null);
  const close = () => setOpen(null);
  return (
    <StateSection title="Modals" hint="Esc or the backdrop closes them">
      <div className="flex flex-wrap gap-2.5">
        {TRIGGERS.map((t) => (
          <Button key={t.key} variant={t.key === "failed" || t.key === "payment" ? "danger" : "tertiary"} onClick={() => setOpen(t.key)}>
            {t.label}
          </Button>
        ))}
        <DepositButton />
      </div>
      <BoughtDialog open={open === "bought"} onClose={close} {...ORDER} repeats="Monday" />
      <OrderFailedDialog open={open === "failed"} onClose={close} onRetry={close} basketName={ORDER.basketName} amount={ORDER.amount} />
      <ProcessingDialog open={open === "processing"} onClose={close} {...ORDER} />
      <ConfirmSellDialog open={open === "sell"} onClose={close} onConfirm={close} basketName="Chip Kings" stockCount={6} proceeds={312.4} gain={37.4} />
      <SessionExpiredDialog open={open === "session"} onClose={close} email="nia@hey.com" />
      <PaymentFailedDialog open={open === "payment"} onClose={close} onRetry={close} amount={100} method="Apple Pay" />
      <GiftSentDialog open={open === "gift"} onClose={close} to="@leowatches" amount={25} basketName="Chip Kings" code="01JDEMOGIFTCODE0000000000" />
    </StateSection>
  );
}
