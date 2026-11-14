import { SectionHead } from "@/components/data-display/SectionHead";
import { SkeletonText } from "@/components/data-display/SkeletonText";
import { SpheresSkeleton } from "@/components/market/SpheresSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";

const ROWS = 3;

// PopularGifts while it loads: three basket rows, each with a Gift button.
export function PopularGiftsSkeleton() {
  return (
    <section className="flex flex-col gap-2">
      <SectionHead title="Popular to gift" />
      <ul className="flex flex-col">
        {Array.from({ length: ROWS }, (_, i) => (
          <li key={i} className="divider-inset-20 flex items-center gap-3 py-3.5">
            <SpheresSkeleton size={28} />
            <div className="min-w-0 flex-1">
              <SkeletonText className="w-32 text-control" />
              {/* HolderCount is an inline box, so its line keeps the row's taller body line height. */}
              <SkeletonText className="h-5.5 w-10 text-small" />
            </div>
            <SkeletonText className="w-14 text-small" />
            <ButtonSkeleton size="sm" icon>
              Gift
            </ButtonSkeleton>
          </li>
        ))}
      </ul>
    </section>
  );
}
