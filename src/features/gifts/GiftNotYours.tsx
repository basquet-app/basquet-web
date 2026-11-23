import { ButtonLink } from "@/components/ui/ButtonLink";
import { GiftCard } from "@/components/wallet/GiftCard";
import { formatUsdShort } from "@/lib/format";
import { atHandle } from "@/lib/identity";
import type { Gift } from "@/types/gift";
import type { AllocationItem } from "@/types/stock";

type GiftNotYoursProps = { gift: Gift; items?: AllocationItem[]; yours: boolean };

// A waiting gift opened by its sender, or by someone it isn't for: what it is and who can claim it, with nothing to claim.
export function GiftNotYours({ gift, items, yours }: GiftNotYoursProps) {
  return (
    <div className="flex w-full max-w-110 flex-col gap-4">
      <div className="flex flex-col gap-1">
        <p className="text-small text-ink-2">{yours ? "Your gift" : `From ${atHandle(gift.from)}`}</p>
        <h1 className="text-display">
          {formatUsdShort(gift.amount)} of {gift.basketName}
        </h1>
      </div>
      <div className="text-left">
        <GiftCard from={gift.from} to={gift.to} amount={gift.amount} basketName={gift.basketName} items={items} message={gift.message} status="pending" eyebrow={yours ? "Your gift" : "A gift"} />
      </div>
      <p className="text-ink-2">{yours ? "This is your gift. It’s waiting for someone to claim it." : `This gift is for ${atHandle(gift.to)}.`}</p>
      {yours ? (
        <ButtonLink href="/gifts" size="lg" variant="tertiary">
          See your gifts
        </ButtonLink>
      ) : (
        <ButtonLink href="/baskets" size="lg" variant="tertiary">
          Explore baskets
        </ButtonLink>
      )}
    </div>
  );
}
