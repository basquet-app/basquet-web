import type { ReactNode } from "react";
import { Skeleton } from "./Skeleton";
import { SkeletonWords } from "./SkeletonWords";

type HeroCardSkeletonProps = {
  /** The small lime label, shown for real (e.g. "Your gifts"). */
  kicker: string;
  /** Sample headline and line, drawn as bars so they wrap like the real copy in the narrow column. */
  title: string;
  line: string;
  action: ReactNode;
};

// The glass story card (GiftHero, RankHero) while it loads: kicker, headline, a line, the button and the art.
export function HeroCardSkeleton({ kicker, title, line, action }: HeroCardSkeletonProps) {
  return (
    <section className="glass glass-rim relative overflow-hidden rounded-lg p-5 sm:p-6">
      <span aria-hidden className="gift-glow pointer-events-none absolute inset-0" />
      <div className="relative flex items-center justify-between gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <p className="text-caption font-semibold tracking-label text-lime uppercase">{kicker}</p>
          <p className="text-heading">
            <SkeletonWords>{title}</SkeletonWords>
          </p>
          <p className="text-control">
            <SkeletonWords>{line}</SkeletonWords>
          </p>
          <div className="mt-3">{action}</div>
        </div>
        <div className="-my-4 pr-2 max-sm:hidden lg:pr-4">
          {/* Both cards' illustrations are 240 by 192. */}
          <Skeleton className="h-48 w-60 flex-none rounded-lg" />
        </div>
      </div>
    </section>
  );
}
