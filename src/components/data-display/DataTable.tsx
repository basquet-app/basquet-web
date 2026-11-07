import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type DataTableProps = {
  columns: string;
  head: ReactNode[];
  rows: { key: string; cells: ReactNode[] }[];
  minWidth?: string;
};

export function DataTable({ columns, head, rows, minWidth = "min-w-140" }: DataTableProps) {
  return (
    <div className="-mx-2 overflow-x-auto" role="table">
      <div className={cn("flex flex-col", minWidth)}>
        <div role="row" className={cn("grid min-h-9 items-center gap-4 px-2 text-caption font-semibold tracking-ticker text-ink-2", columns)}>
          {head.map((cell, i) => (
            <span role="columnheader" key={i} className={cn(i > 0 && "text-right")}>
              {cell}
            </span>
          ))}
        </div>
        {rows.map((row) => (
          <div role="row" key={row.key} className={cn("grid min-h-16 items-center gap-4 border-t border-line px-2", columns)}>
            {row.cells.map((cell, i) => (
              <span role="cell" key={i} className={cn("min-w-0", i > 0 && "text-right font-semibold tabular-nums")}>
                {cell}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
