import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Row = { label: ReactNode; value: ReactNode; detail?: ReactNode; tone?: "up" | "down" };

// A plain label → value list: the body of most dashboard panels.
export function Rows({ rows, empty = "Nothing yet." }: { rows: Row[]; empty?: string }) {
  if (!rows.length) return <p className="text-small text-ink-3">{empty}</p>;
  return (
    <dl className="flex flex-col">
      {rows.map((row, i) => (
        <div key={i} className="flex items-baseline justify-between gap-3 py-2 not-first:border-t not-first:border-line">
          <dt className="min-w-0 flex-1">
            <div className="truncate">{row.label}</div>
            {row.detail ? <div className="truncate text-caption text-ink-3">{row.detail}</div> : null}
          </dt>
          <dd className={cn("flex-none font-semibold tabular-nums", row.tone === "up" && "text-up", row.tone === "down" && "text-down")}>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}
