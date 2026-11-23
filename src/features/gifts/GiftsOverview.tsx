import { TwoColumn } from "@/components/layout/TwoColumn";
import type { Basket } from "@/types/basket";
import type { ReceivedGift, SentGift } from "@/types/gift";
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
    <TwoColumn
      airy
      mobileRail="hidden"
      main={
        <div className="flex flex-col gap-8 lg:gap-10">
          <GiftHero sent={sent} received={received} />
          {/* On phones Send again sits under the banner; desktop shows it in the right column. */}
          <div className="lg:hidden">
            <SendAgain people={recipients} />
          </div>
          <GiftHistory sent={sent} received={received} />
          <PopularGifts baskets={popular} />
        </div>
      }
      rail={
        <>
          <SendAgain people={recipients} />
          <div className="max-lg:hidden">
            <HowGiftsWork />
          </div>
        </>
      }
    />
  );
}
