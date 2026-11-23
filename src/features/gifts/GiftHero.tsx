import { formatUsdShort } from "@/lib/format";
import type { ReceivedGift, SentGift } from "@/types/gift";
import { GiftButton } from "./GiftButton";
import { GiftHeroArt } from "./GiftHeroArt";
import { GiftTotals } from "./GiftTotals";

type GiftHeroProps = {
  sent: SentGift[];
  received: ReceivedGift[];
};

// Your gifting as a short story: the total, how many friends, what's still waiting, then Sent and Received side by side.
export function GiftHero({ sent, received }: GiftHeroProps) {
  const total = sent.reduce((sum, g) => sum + g.amount, 0);
  const waiting = sent.filter((g) => g.status === "pending").length;
  const friends = new Set(sent.map((g) => g.to.handle)).size;
  return (
    <section className="glass glass-rim relative overflow-hidden rounded-lg p-5 sm:p-6">
      <span aria-hidden className="gift-glow pointer-events-none absolute inset-0" />
      <div className="relative flex items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <p className="text-caption font-semibold tracking-label text-lime uppercase">Your gifts</p>
          <h2 className="text-heading">
            {/* Unclaimed links have nobody to count yet, so "to 0 friends" is left off. */}
            {sent.length ? (friends ? `${formatUsdShort(total)} gifted to ${friends} ${friends === 1 ? "friend" : "friends"}` : `${formatUsdShort(total)} gifted`) : "Gift a basket of stocks"}
          </h2>
          <p className="text-control text-ink-2">
            {!sent.length ? "Send a friend a basket from $5. They claim it with a link." : waiting ? `${waiting} still waiting to be claimed.` : "Every gift has been claimed."}
          </p>
          {sent.length || received.length ? (
            <div className="mt-3">
              <GiftTotals sent={sent} received={received} />
            </div>
          ) : null}
          <div className="mt-3">
            <GiftButton>New gift</GiftButton>
          </div>
        </div>
        <div className="-my-4 pr-2 max-sm:hidden lg:pr-4">
          <GiftHeroArt tickers={sent[0]?.items?.map((i) => i.label)} tag={formatUsdShort(total)} />
        </div>
      </div>
    </section>
  );
}
