import { SegmentedControlSkeleton } from "@/components/forms/SegmentedControlSkeleton";
import { SkeletonPage } from "@/components/layout/SkeletonPage";
import { MainAppBarSkeleton } from "@/components/navigation/MainAppBarSkeleton";
import { TopBarSkeleton } from "@/components/navigation/TopBarSkeleton";
import { ButtonSkeleton } from "@/components/ui/ButtonSkeleton";
import { BasketListRowSkeleton } from "./BasketListRowSkeleton";
import { BASKET_SORTS, BASKET_TABS } from "./filter-baskets";

const ROWS = 8;

// The Baskets page while it loads: toolbar with its tabs and buttons, the column header, then rows.
export function BasketsSkeleton() {
  return (
    <SkeletonPage>
      <TopBarSkeleton title="Baskets" flush />
      <MainAppBarSkeleton flush title="Baskets" action={<ButtonSkeleton size="sm" icon />} />
      <div className="flex flex-col gap-2">
        <div className="sticky-fade sticky top-28 z-10 -mx-4 flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:-mx-6 sm:px-6 lg:top-31.5 lg:-mx-8 lg:px-8">
          <div className="flex max-sm:-mx-4 max-sm:overflow-hidden max-sm:px-4">
            <SegmentedControlSkeleton options={[...BASKET_TABS]} className="flex-none" />
          </div>
          <div className="hidden flex-wrap gap-2.5 lg:flex">
            <ButtonSkeleton icon>Sort: {BASKET_SORTS.best}</ButtonSkeleton>
            <ButtonSkeleton icon>Build your own</ButtonSkeleton>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="@container -mx-3 flex flex-col">
            <div className="mb-1 hidden grid-cols-basket-list gap-3 @min-[740px]:gap-6 rounded-xs bg-surface px-3 py-2.5 text-caption font-medium text-ink-2 sm:grid">
              <span>Basket</span>
              <span className="text-right">Holders</span>
              <span />
              <span className="text-right">Return</span>
            </div>
            <ul className="flex flex-col">
              {Array.from({ length: ROWS }, (_, i) => (
                <BasketListRowSkeleton key={i} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SkeletonPage>
  );
}
