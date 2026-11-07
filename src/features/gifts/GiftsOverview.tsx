import { TwoColumn } from "@/components/layout/TwoColumn";
import { MobileDock } from "@/components/layout/MobileDock";
import type { Basket } from "@/types/basket";
import type { ReceivedGift, SentGift } from "@/types/gift";
import { GiftButton } from "./GiftButton";
import { GiftHero } from "./GiftHero";
import { HowGiftsWork } from "./HowGiftsWork";
import { PopularGifts } from "./PopularGifts";
import { SendAgain } from "./SendAgain";
import { GiftHistory } from "./GiftHistory";

type GiftsOverviewProps = {
  sent: SentGift[];
  received: ReceivedGift[];
  popular: Basket[];
};

// Gifts page: pitch, sent and received gifts, gift ideas; sending happens in the gift modal.
export function GiftsOverview({ sent, received, popular }: GiftsOverviewProps) {
  const recipients = sent.map((g) => g.to).filter((p, i, all) => all.findIndex((q) => q.handle === p.handle) === i);
  return (
    <>
      <TwoColumn
        className="xl:gap-x-12"
        railWidth="sm"
        stretchRail
        mobileRail="last"
        main={
          <div className="flex flex-col gap-8 lg:gap-10">
            <GiftHero sent={sent} />
            <GiftHistory sent={sent} received={received} />
            <PopularGifts baskets={popular} />
          </div>
        }
        rail={
          <>
            <SendAgain people={recipients} />
            <div className="xl:mt-auto">
              <HowGiftsWork />
            </div>
          </>
        }
      />
      <MobileDock>
        <GiftButton size="lg" block>
          New gift
        </GiftButton>
      </MobileDock>
    </>
  );
}
