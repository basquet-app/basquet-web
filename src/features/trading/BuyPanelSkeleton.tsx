import { Skeleton } from "@/components/data-display/Skeleton";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { FREQUENCIES } from "./frequencies";
import { GasFree } from "./GasFree";

const QUICK = ["$5", "$25", "$100", "Max"];

// BuyPanel while it loads: side and frequency switches, the amount with its quick chips, how you pay and the buy button.
export function BuyPanelSkeleton() {
  return (
    <section className="flex flex-col gap-5 rounded-md border border-line bg-surface p-5">
      <SegmentedControlSkeleton options={["Buy", "Sell"]} />
      <div className="-mx-2 flex flex-col items-center gap-4 px-4 py-6">
        <SkeletonText className="w-28 text-amount" />
        <div className="flex w-full justify-center gap-2">
          {QUICK.map((q) => (
            <Skeleton key={q} className="flex h-9 flex-1 items-center rounded-xs px-3 text-control font-semibold">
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
