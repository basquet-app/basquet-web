import { Chip } from "@/components/ui/Chip";
import { ACTIVITY_FILTERS, type ActivityFilter } from "@/lib/activity-groups";

// All, Buys, Sells, Gifts, Deposits, Withdrawals; scrolls sideways on phones, wraps on desktop.
export function ActivityFilters({ value, onChange }: { value: ActivityFilter; onChange: (filter: ActivityFilter) => void }) {
  return (
    <div role="group" aria-label="Filter activity" className="-mx-4 flex gap-2 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-wrap lg:px-0">
      {ACTIVITY_FILTERS.map((f) => (
        <Chip key={f} pressed={f === value} onClick={() => onChange(f)} className="flex-none">
          {f}
        </Chip>
      ))}
    </div>
  );
}
