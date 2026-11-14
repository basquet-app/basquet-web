import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { FREQUENCIES } from "./frequencies";
import { GasFree } from "./GasFree";

const QUICK = ["$5", "$25", "$100"];

// BuyPanel while it loads: side and frequency switches, the amount with its quick chips, how you pay and the buy button.
export function BuyPanelSkeleton() {
  return (
    <section className="glass glass-rim flex flex-col gap-1 rounded-lg p-5 sm:p-6">
      <SegmentedControlSkeleton block options={["Buy", "Sell"]} />
      <div className="-mx-2 flex flex-col items-center gap-4 px-4 py-6">
        <SkeletonText className="w-28 text-amount" />
        <div className="flex flex-wrap justify-center gap-2">
          {QUICK.map((q) => (
            <Skeleton key={q} className="flex h-9 items-center rounded-full px-4 text-control font-semibold">
              {q}
            </Skeleton>
          ))}
        </div>
      </div>
      <SegmentedControlSkeleton block options={FREQUENCIES.map((f) => f.label)} />
      <div className="mt-5 flex flex-col gap-3">
        <Skeleton className="h-15.5 rounded-md" />
        <ButtonSkeleton size="lg" block>
          Buy for $5
        </ButtonSkeleton>
        <p className="flex justify-center text-small">
          <GasFree />
        </p>
      </div>
    </section>
  );
}
