import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type DetailRow = {
  label: string;
  value: ReactNode;
  emphasis?: "up" | "down";
};

type DetailRowsProps = {
  rows: DetailRow[];
  tone?: "default" | "error";
};

export function DetailRows({ rows, tone = "default" }: DetailRowsProps) {
  const error = tone === "error";
  return (
    <dl
      className={cn(
        "flex w-full flex-col rounded-md px-4 py-1 text-left",
        error ? "border border-down/40 bg-down-soft" : "bg-glass-2 shadow-hairline",
      )}
    >
      {rows.map((row) => (
        <div
          key={row.label}
          className={cn("flex justify-between gap-3 py-2.75 text-control", "not-first:border-t", error ? "border-down/20" : "border-line")}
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
