import { api } from "@/api/browser";
import { toAmount } from "@/api/mappers";
import { approveWithdrawal, type SignWithdrawal } from "@/lib/withdrawal-approval";
import type { IntentKeys } from "@/lib/intent-keys";

export type Withdrawal = { id: string; to: string; amount: string; status: "created" | "sent" | "failed"; failureReason: string | null; txHash: string | null };
export type PastWithdrawal = Withdrawal & { createdAt: string };

export const WITHDRAWAL_STATUS = { created: "Sending", sent: "Sent", failed: "Failed" } as const;

// The latest withdrawal to each address, newest first, so the same wallet isn't offered twice.
export const latestPerAddress = (items: PastWithdrawal[], shown: number) =>
  items.filter((w, i) => items.findIndex((v) => v.to.toLowerCase() === w.to.toLowerCase()) === i).slice(0, shown);

const POLL_MS = 1500;
// About a minute of waiting; after that the send carries on in the background and a notification says how it ended.
const MAX_POLLS = 40;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Asks for USDC to be sent to an address, then waits until it is sent or refused. The key belongs to the request: if asking
// throws (a dropped connection), trying the same withdrawal again reuses it and can't send twice. A failed status check is not
// a failed withdrawal, so it just waits for the next one; one still in progress at the end is returned as "created".
export async function withdraw({ to, amount }: { to: string; amount: number | "all" }, keys: IntentKeys, sign: SignWithdrawal, pollMs = POLL_MS): Promise<Withdrawal> {
  const body = { to: to.trim(), amount: amount === "all" ? "all" : toAmount(amount) };
  const idempotencyKey = keys.for(JSON.stringify(body));
  const approval = await approveWithdrawal(body.to, body.amount, idempotencyKey, sign);
  let { withdrawal } = await api<{ withdrawal: Withdrawal }>("/withdrawals", { method: "POST", body: { ...body, approval }, idempotencyKey });
  keys.settled();
  for (let i = 0; i < MAX_POLLS && withdrawal.status === "created"; i++) {
    await wait(pollMs);
    withdrawal = (await api<{ withdrawal: Withdrawal }>(`/withdrawals/${encodeURIComponent(withdrawal.id)}`).catch(() => ({ withdrawal }))).withdrawal;
  }
  return withdrawal;
}
