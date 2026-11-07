import { AllocationDonut } from "@/components/charts/AllocationDonut";
import { Panel } from "@/components/data-display/Panel";
import { SectionHead } from "@/components/data-display/SectionHead";
import { STOCK_FILL } from "@/constants/stock-colors";
import { cn } from "@/lib/cn";
import { colorAt } from "@/lib/stock-color";
import type { AllocationItem } from "@/types/stock";

type ExposurePanelProps = {
  items: AllocationItem[];
};

export function ExposurePanel({ items }: ExposurePanelProps) {
  const top = items[0];
  return (
    <section className="flex flex-col gap-3">
      <SectionHead title="By stock" />
      <Panel>
        <div className="flex items-center gap-6">
          <AllocationDonut items={items}>
            {top ? (
              <span>
                <span className="block text-caption text-ink-2">Top</span>
                <span className="block text-section font-semibold">
                  {top.label}
                </span>
              </span>
            ) : null}
          </AllocationDonut>
          <ul className="flex min-w-0 flex-1 flex-col gap-2.5">
            {items.map((it, i) => (
              <li
                key={it.label}
                className="flex items-center gap-3 text-small"
              >
                {/* A small dot keys each row to its donut slice; logos would double up on it. */}
                <span
                  className={cn(
                    "size-2 flex-none rounded-full",
                    STOCK_FILL[colorAt(i, it.color)],
                  )}
                />
                <span className="min-w-0 flex-1 truncate font-medium tracking-ticker">
                  {it.label}
                </span>
                <span className="text-ink-2 tabular-nums">{it.weight}%</span>
              </li>
            ))}
          </ul>
        </div>
      </Panel>
    </section>
  );
}
