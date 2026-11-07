"use client";

import { ActionRow } from "@/components/data-display/ActionRow";
import { DepositFlow } from "@/components/wallet/DepositFlow";
import { useToast } from "@/components/toasts/useToast";
import { useGiftModal } from "@/features/gifts/gift-modal-context";

export function HomeActions() {
  const toast = useToast();
  const gift = useGiftModal();
  return (
    <DepositFlow>
      {(openDeposit) => (
        <ActionRow
          items={[
            { icon: "plus", label: "Buy", href: "/baskets" },
            { icon: "arrow-down-left", label: "Deposit", onSelect: openDeposit },
            { icon: "gift", label: "Gift", onSelect: () => gift.open() },
            { icon: "swap", label: "Rebalance", onSelect: () => toast({ kind: "ok", title: "Rebalance queued" }) },
          ]}
        />
      )}
    </DepositFlow>
  );
}
