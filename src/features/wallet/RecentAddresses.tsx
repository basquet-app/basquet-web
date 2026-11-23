"use client";

import { usePastWithdrawals } from "@/hooks/usePastWithdrawals";
import { formatUsd } from "@/lib/format";
import { shortAddress } from "@/lib/identity";
import { timeAgo } from "@/lib/time-ago";
import { latestPerAddress, WITHDRAWAL_STATUS } from "@/services/client/withdrawals";

const SHOWN = 3;
// Enough recent sends to find three different addresses.
const READ = 20;

// Under the withdraw form: where you sent money before. Tapping one fills in its address, since most people withdraw to the
// same wallet again. Nothing shows until there is one.
export function RecentAddresses({ open, onPick }: { open: boolean; onPick: (address: string) => void }) {
  const items = latestPerAddress(usePastWithdrawals(READ, open), SHOWN);
  if (!items.length) return null;
  return (
    <section className="flex w-full flex-col gap-1 text-left">
      <h3 className="text-small font-medium text-ink-2">Recent</h3>
      <ul className="flex flex-col">
        {items.map((w) => (
          <li key={w.id} className="not-first:border-t not-first:border-line">
            <button type="button" onClick={() => onPick(w.to)} aria-label={`Send to ${w.to}`} className="flex w-full items-center justify-between gap-3 rounded-sm py-2.5 text-left transition-colors hover:text-lime focus-ring">
              <span className="min-w-0">
                <span className="block truncate text-control font-semibold">To {shortAddress(w.to)}</span>
                <span className="block text-small text-ink-2">
                  {WITHDRAWAL_STATUS[w.status]} · {timeAgo(w.createdAt)}
                </span>
              </span>
              <span className="flex-none text-control font-semibold tabular-nums">{formatUsd(Number(w.amount))}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
