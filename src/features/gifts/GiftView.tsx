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
      title={gift.status === "claimed" ? "This gift was already claimed" : "This gift has expired"}
      description={`${gift.status === "claimed" ? "Each gift link works once." : "Unclaimed gifts go back after 30 days."} Ask ${atHandle(gift.from) || "them"} to send a new one, or start your own basket from $5.`}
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
