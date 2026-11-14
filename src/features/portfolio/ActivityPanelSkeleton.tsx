import { ListRowSkeleton } from "@/components/data-display/ListRowSkeleton";
import { SectionHead } from "@/components/data-display/SectionHead";

// ActivityPanel while it loads: the heading (when shown) and compact rows.
export function ActivityPanelSkeleton({ showTitle = true, rows = 6 }: { showTitle?: boolean; rows?: number }) {
  return (
    <section className="flex flex-col gap-2">
      {showTitle ? <SectionHead size="sm" title="Activity" /> : null}
      <div className="-mx-4 flex flex-col">
        {Array.from({ length: rows }, (_, i) => (
          <ListRowSkeleton key={i} compact />
        ))}
      </div>
    </section>
  );
}
