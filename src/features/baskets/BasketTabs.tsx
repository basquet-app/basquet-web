"use client";

import { useState, type ReactNode } from "react";
import { SegmentedControl } from "@/components/forms/SegmentedControl";

type BasketTab = {
  label: string;
  /** Small text on the right of the tab row while this tab is open. */
  meta?: ReactNode;
  content: ReactNode;
};

// What's inside and Feed share one spot under the chart, switched by tabs.
export function BasketTabs({ tabs }: { tabs: BasketTab[] }) {
  const [active, setActive] = useState(tabs[0]?.label ?? "");
  const tab = tabs.find((t) => t.label === active) ?? tabs[0];
  return (
    <section className="flex flex-col gap-3">
      <div className="flex items-center justify-between gap-3">
        <SegmentedControl label="Basket details" options={tabs.map((t) => t.label)} value={active} onChange={setActive} />
        {tab?.meta}
      </div>
      <div role="tabpanel" aria-label={tab?.label}>
        {tab?.content}
      </div>
    </section>
  );
}
