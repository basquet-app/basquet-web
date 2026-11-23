"use client";

import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import { toMoney } from "@/api/mappers";
import { WITHDRAWAL_NOTE } from "@/constants/copy";
import { GasFree } from "@/features/trading/GasFree";
import type { PastWithdrawal } from "@/services/client/withdrawals";
import type { ActivityItem } from "@/types/portfolio";
import { CopyValue } from "./CopyValue";
import { DetailHero } from "./DetailHero";
import { ExplorerLink } from "./ExplorerLink";
import type { StatusTone } from "./StatusPill";
import { useDateTime } from "./useDateTime";

const WITHDRAWAL_STATUS: Record<PastWithdrawal["status"], [StatusTone, string]> = { created: ["pending", "Sending"], sent: ["done", "Sent"], failed: ["failed", "Failed"] };

const transaction = (hash?: string | null): DetailRow[] => (hash ? [{ label: "Transaction", value: <CopyValue value={hash} what="Transaction" /> }] : []);

// USDC sent out to an address: where to, when, and the transaction that carried it.
export function WithdrawalDetail({ withdrawal: w }: { withdrawal: PastWithdrawal }) {
  const when = useDateTime();
  const [tone, status] = WITHDRAWAL_STATUS[w.status];
  const rows: DetailRow[] = [
    { label: "To", value: <CopyValue value={w.to} what="Address" /> },
    { label: "Network", value: "Base" },
    { label: w.status === "sent" ? "Sent" : "Requested", value: when(w.createdAt) },
    ...(w.status === "failed" ? [{ label: "Reason", value: w.failureReason ?? "Unknown" }] : []),
    { label: "Network fee", value: <GasFree /> },
    { label: "They receive", value: `${w.amount} USDC` },
    ...transaction(w.txHash),
  ];
  return (
    <div className="flex flex-col gap-5.5">
      <DetailHero icon="withdraw" line="Withdrew USDC" amount={toMoney(w.amount)} tone={tone} status={status} />
      <DetailRows rows={rows} />
      <p className="px-2 text-center text-caption text-ink-3">{WITHDRAWAL_NOTE}</p>
      <ExplorerLink hash={w.txHash} />
    </div>
  );
}

type ReceivedProps = { item: ActivityItem; icon: ActivityItem["icon"]; line: string; from: string; note?: string };

// Money that came in and is recorded whole on its Activity row: a deposit (by card or from a wallet) or a creator fee.
export function ReceivedDetail({ item, icon, line, from, note }: ReceivedProps) {
  const when = useDateTime();
  const rows: DetailRow[] = [
    ...(from ? [{ label: "From", value: from }] : []),
    { label: "Network", value: "Base" },
    { label: "Received", value: when(item.createdAt) },
    { label: "Amount", value: `${(item.amount ?? 0).toFixed(2)} USDC` },
    ...transaction(item.txHash),
  ];
  return (
    <div className="flex flex-col gap-5.5">
      <DetailHero icon={icon} line={line} amount={item.amount ?? 0} tone="done" status="Received" />
      <DetailRows rows={rows} />
      {note ? <p className="px-2 text-center text-caption text-ink-3">{note}</p> : null}
      <ExplorerLink hash={item.txHash} />
    </div>
  );
}
