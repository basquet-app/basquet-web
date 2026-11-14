import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { AvatarSkeleton } from "@/components/ui/AvatarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { LiveTitle } from "./LiveTrades";

const ROWS = 4;

// LiveTrades while it loads: the Live heading, then a face, two lines and a Copy button per trade.
export function LiveTradesSkeleton({ size = "sm" }: { size?: "sm" | "md" }) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead size={size} title={<LiveTitle />} />
      <div className="-mx-4 flex flex-col">
        {Array.from({ length: ROWS }, (_, i) => (
          <div key={i} className="flex items-center gap-3 px-4 py-2">
            <AvatarSkeleton size="md" />
            <div className="min-w-0 flex-1">
              <SkeletonText className="w-44 text-control" />
              <div className="flex items-center gap-1.5 text-small">
                <SpheresSkeleton size={20} />
                <SkeletonText className="w-16" />
              </div>
            </div>
            <ButtonSkeleton size="sm" icon>
              Copy
            </ButtonSkeleton>
          </div>
        ))}
      </div>
    </section>
  );
}
