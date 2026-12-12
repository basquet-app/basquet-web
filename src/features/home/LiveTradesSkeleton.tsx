import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { LiveTitle } from "./LiveTrades";

const ROWS = 4;

// LiveTrades while it loads: the Live heading, then a face, two lines and a Copy button per trade.
export function LiveTradesSkeleton({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <section className="market-rail flex flex-col gap-2">
      <SectionHead size={size} title={<LiveTitle />} />
      <div>
        {Array.from({ length: ROWS }, (_, i) => (
          <div key={i} className="flex items-center gap-3 py-3.5 divider-inset-12">
            <AvatarSkeleton size="md" />
            <div className="min-w-0 flex-1">
              <SkeletonText className="w-4/5 text-control" />
              <SkeletonText className="mt-1 w-20 text-caption" />
            </div>
            <ButtonSkeleton size="sm" className="h-8 px-3.5">Copy</ButtonSkeleton>
          </div>
        ))}
      </div>
    </section>
  );
}
