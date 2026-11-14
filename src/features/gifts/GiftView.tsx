import type { Gift } from "@/types/gift";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/data-display/EmptyState";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SUPPORT_EMAIL } from "@/constants/copy";
import { atHandle } from "@/lib/identity";
import { getBasket } from "@/services/catalog";
import { getGift } from "@/services/gifts";
import { ClaimGift } from "./ClaimGift";

type GiftViewProps = {
  params: PageProps<"/gift/[code]">["params"];
};

// Why a gift link no longer works, by what happened to it.
const GONE: Record<Exclude<Gift["status"], "ready">, { title: string; why: string }> = {
  claimed: { title: "This gift was already claimed", why: "Each gift link works once." },
  expired: { title: "This gift has expired", why: "Unclaimed gifts go back after 30 days." },
  returned: { title: "This gift was returned", why: "It went back to the sender." },
  cancelled: { title: "This gift was cancelled", why: "The sender took it back." },
};

export async function GiftView({ params }: GiftViewProps) {
  const gift = await getGift((await params).code);
  if (!gift) notFound();
  if (gift.status === "ready") {
    const basket = await getBasket(gift.basketId);
    return <ClaimGift gift={gift} items={basket?.allocation.slice(0, 3)} />;
  }
  return (
    <EmptyState
      size="page"
      kind="warn"
      icon="gift"
      title={GONE[gift.status].title}
      description={`${GONE[gift.status].why} Ask ${atHandle(gift.from) || "them"} to send a new one, or start your own basket from $5.`}
      actions={
        <>
          <ButtonLink href="/baskets" size="lg">
            Explore baskets
          </ButtonLink>
          <ButtonLink href={`mailto:${SUPPORT_EMAIL}`} size="lg" variant="ghost">
            Get help
          </ButtonLink>
        </>
      }
    />
  );
}
