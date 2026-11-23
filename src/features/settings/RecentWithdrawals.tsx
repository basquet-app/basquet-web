"use client";

import { TextLink } from "@/components/ui/TextLink";
import { txUrl } from "@/lib/explorer";
import { formatUsd } from "@/lib/format";
import { shortAddress } from "@/lib/identity";
import { timeAgo } from "@/lib/time-ago";
import { usePastWithdrawals } from "@/hooks/usePastWithdrawals";
import { WITHDRAWAL_STATUS as STATUS } from "@/services/client/withdrawals";
const SHOWN = 5;

// Your last few withdrawals under Payments, read after the page shows so Settings never waits for them. Nothing renders
// until there is one; the full record, with everything else that moved your money, is Activity.
export function RecentWithdrawals() {
  const items = usePastWithdrawals(SHOWN);
  if (!items.length) return null;
  return (
    <div className="flex flex-col gap-1 pt-3">
      <h3 className="text-small font-semibold text-ink-2">Recent withdrawals</h3>
      <ul className="flex flex-col">
        {items.map((w) => (
          <li key={w.id} className="flex items-baseline justify-between gap-3 py-2 not-first:border-t not-first:border-line">
            <span className="min-w-0">
              <span className="block truncate text-control">To {shortAddress(w.to)}</span>
              <span className="block text-small text-ink-2">
                {STATUS[w.status]}
                {w.status === "failed" && w.failureReason ? `: ${w.failureReason}` : ""} · {timeAgo(w.createdAt)}
                {w.txHash ? (
                  <>
                    {" · "}
                    <TextLink href={txUrl(w.txHash)}>View on Basescan</TextLink>
                  </>
                ) : null}
              </span>
            </span>
            <span className="flex-none font-semibold tabular-nums">{formatUsd(Number(w.amount))}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
