import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type DetailRow = {
  label: string;
  value: ReactNode;
  emphasis?: "up" | "down";
};

type DetailRowsProps = {
  rows: DetailRow[];
  /** No card and no lines: label left, value right, as on an Activity detail. */
  plain?: boolean;
};

export function DetailRows({ rows, plain }: DetailRowsProps) {
  return (
    <dl className={cn("flex w-full flex-col text-left", plain ? "gap-0.5" : "rounded-md bg-glass-2 px-4 py-1 shadow-hairline")}>
      {rows.map((row) => (
        <div
          key={row.label}
          className={cn("flex justify-between gap-3 text-control", plain ? "py-1.5" : "border-line py-2.75 not-first:border-t")}
        >
          <dt className="text-ink-2">{row.label}</dt>
          <dd className={cn("font-semibold tabular-nums", plain && "font-medium", row.emphasis === "down" && "text-down", row.emphasis === "up" && "text-up")}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
