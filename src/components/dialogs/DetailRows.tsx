import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type DetailRow = {
  label: string;
  value: ReactNode;
  emphasis?: "up" | "down";
};

type DetailRowsProps = {
  rows: DetailRow[];
};

export function DetailRows({ rows }: DetailRowsProps) {
  return (
    <dl className="flex w-full flex-col rounded-md bg-glass-2 px-4 py-1 text-left shadow-hairline">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex justify-between gap-3 border-line py-2.75 text-control not-first:border-t"
        >
          <dt className="text-ink-2">{row.label}</dt>
          <dd className={cn("font-semibold tabular-nums", row.emphasis === "down" && "text-down", row.emphasis === "up" && "text-up")}>
            {row.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
