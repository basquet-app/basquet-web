import type { Gift } from "@/types/gift";
import { DEV_ACCOUNT } from "@/constants/env";
import { EmptyState } from "@/components/data-display/EmptyState";
import { CurrentUserProvider } from "@/components/session/CurrentUserProvider";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { atHandle } from "@/lib/identity";
import { getBasket } from "@/services/catalog";
import { getGift } from "@/services/gifts";
import { getMe } from "@/services/session";
import { ClaimGift } from "./ClaimGift";
import { claimState } from "./claim-state";
import { GiftNotYours } from "./GiftNotYours";

type GiftViewProps = {
  params: PageProps<"/gift/[code]">["params"];
};

// Why a gift link no longer works, by what happened to it.
const GONE: Record<Exclude<Gift["status"], "ready">, { title: string; why: string }> = {
  claimed: { title: "This gift was already claimed", why: "Each gift link works once." },
  expired: { title: "This gift has expired", why: "It wasn’t claimed in 30 days, so the money went back to the sender." },
  returned: { title: "This gift was returned", why: "It went back to the sender." },
  cancelled: { title: "This gift was returned", why: "It couldn’t be delivered, so the money went back to the sender." },
};

export async function GiftView({ params }: GiftViewProps) {
  const { code } = await params;
  const [actual, me] = await Promise.all([getGift(code), getMe()]);
  // The states gallery can preview both outcomes offline. A real code always takes precedence.
  const sample = !actual && !!DEV_ACCOUNT && (code === "nia-25" || code === "used-gift");
  const gift: Gift | undefined = sample ? {
    code, amount: 25, basketId: "chip-kings", basketName: "Chip Kings", from: "basquet",
    message: "A little something to get you started.", status: code === "used-gift" ? "claimed" : "ready",
  } : actual ?? undefined;
  if (!gift) return (
    <EmptyState size="page" kind="warn" icon="gift" title="We couldn’t open this gift"
      description="Check the full link with the sender or try again later."
      actions={<><ButtonLink href="/baskets">Explore baskets</ButtonLink><ButtonLink href={`mailto:${SUPPORT_EMAIL}`} variant="ghost">Get help</ButtonLink></>} />
  );
  if (gift.status !== "ready") {
    const gone = GONE[gift.status];
    return (
      <EmptyState
        size="page"
        kind="warn"
        icon="gift"
        title={gone.title}
        description={`${gone.why} Ask ${atHandle(gift.from) || "them"} to send a new one, or start your own basket from $5.`}
        actions={
          <>
            {/* A dead link still leads somewhere: the gift's own basket when we know it, otherwise all baskets. */}
            <ButtonLink href={gift.basketId ? `/baskets/${gift.basketId}` : "/baskets"} size="lg">
              {gift.basketId && gift.basketName ? `See ${gift.basketName}` : "Explore baskets"}
            </ButtonLink>
            <ButtonLink href={`mailto:${SUPPORT_EMAIL}`} size="lg" variant="ghost">
              Get help
            </ButtonLink>
          </>
        }
      />
    );
  }
  const state = claimState(gift, me?.handle || null);
  const basket = await getBasket(gift.basketId);
  const items = basket?.allocation.slice(0, 3);
  if (state === "yours" || state === "someone-else") return <GiftNotYours gift={gift} items={items} yours={state === "yours"} />;
  // This page sits outside the app shell, so it brings who's looking: the claim needs trading on, and the split needs your handle.
  const person = { name: me?.name ?? "", handle: me?.handle ?? "", avatar: me?.avatar };
  const session = { signedIn: !!me, eligible: me?.eligible, tradingOn: me?.tradingOn, wallet: me?.walletAddress };
  return (
    <CurrentUserProvider me={person} session={session}>
      <ClaimGift preview={sample} gift={gift} items={items} basket={basket} />
    </CurrentUserProvider>
  );
}
