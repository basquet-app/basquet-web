import { HeroCardSkeleton } from "@/components/data-display/HeroCardSkeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { TwoColumn } from "@/components/layout/TwoColumn";
import { AppBar } from "@/components/navigation/AppBar";
import { BackButton } from "@/components/navigation/BackButton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { GiftRowSkeleton } from "./GiftRowSkeleton";
import { HowGiftsWork } from "./HowGiftsWork";
import { PopularGiftsSkeleton } from "./PopularGiftsSkeleton";

const GIFTS = 3;

// Gifts while it loads, laid out like GiftsOverview for someone who hasn't sent one yet; How gifts work never changes, so it shows for real.
export function GiftsSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Gifts" />
      <AppBar left={<BackButton href="/menu" label="Back to menu" />} title="Gifts" />
      <TwoColumn
        mobileRail="hidden"
        main={
          <div className="flex flex-col gap-8 lg:gap-10">
            <HeroCardSkeleton
              kicker="Your gifts"
              title="Gift a basket of stocks"
              line="Send a friend a basket from $5. They claim it with a link."
              action={<ButtonSkeleton icon>New gift</ButtonSkeleton>}
            />
            {/* Send again's phone slot: empty until you've gifted someone, yet it still takes a gap. */}
            <div className="lg:hidden" />
            <section className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-title">Gift history</h2>
                <div className="flex items-center gap-4 text-control font-semibold">
                  <SkeletonText>Received</SkeletonText>
                  <SkeletonText>Sent</SkeletonText>
                </div>
              </div>
              <ul className="flex flex-col">
                {Array.from({ length: GIFTS }, (_, i) => (
                  <GiftRowSkeleton key={i} />
                ))}
              </ul>
            </section>
            <PopularGiftsSkeleton />
          </div>
        }
        rail={
          <div className="max-lg:hidden">
            <HowGiftsWork />
          </div>
        }
      />
    </SkeletonPage>
  );
}
