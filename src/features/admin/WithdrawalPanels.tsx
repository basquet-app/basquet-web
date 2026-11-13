import { Panel } from "@/components/data-display/Panel";
import { TextLink } from "@/components/ui/TextLink";
import { txUrl } from "@/lib/explorer";
import { shortAddress } from "@/lib/identity";
import { timeAgo } from "@/lib/time-ago";
import type { AdminOverview } from "@/types/admin";
import { inPeriod } from "./period";
import { Rows } from "./Rows";

const usd = (amount: string) => `$${Number(amount).toLocaleString("en-US", { minimumFractionDigits: 2 })}`;
const TONES: Record<string, "up" | "down" | undefined> = { sent: "up", failed: "down" };

// Money leaving: the latest withdrawals with where they went, and how many are sent, failed or still on their way.
export function WithdrawalPanels({ data }: { data: AdminOverview }) {
  const { withdrawals } = data;
  const { open } = withdrawals;
  return (
    <>
      <Panel title="Latest withdrawals" className="lg:col-span-2">
        <Rows
          empty="No withdrawals yet."
          rows={withdrawals.recent.map((w) => ({
            label: (
              <>
                {w.handle ? `@${w.handle}` : "a deleted account"} → {shortAddress(w.to)}
              </>
            ),
            detail: (
              <>
                {w.status}
                {w.failureReason ? `: ${w.failureReason}` : ""} · {timeAgo(w.at)}
                {w.txHash ? (
                  <>
                    {" · "}
                    <TextLink href={txUrl(w.txHash)}>Basescan</TextLink>
                  </>
                ) : null}
              </>
            ),
            value: usd(w.amount),
            tone: TONES[w.status],
          }))}
        />
      </Panel>
      <Panel title="Withdrawals by status">
        <Rows
          empty="No withdrawals yet."
          rows={[
            ...withdrawals.byStatus.map((s) => ({ label: s.status, value: s.total.toLocaleString(), detail: `${usd(s.volume)} · ${s.period} ${inPeriod(data.period)}`, tone: TONES[s.status] })),
            ...(open.count ? [{ label: "Still on their way", value: open.count.toLocaleString(), detail: open.oldest ? `oldest asked ${timeAgo(open.oldest)}` : undefined, tone: "down" as const }] : []),
          ]}
        />
      </Panel>
    </>
  );
}
