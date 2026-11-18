import type { ReactNode } from "react";
import type { AdminOverview } from "@/types/admin";
import { AdminToolbar } from "./AdminToolbar";

type AdminFrameProps = { title: string; data?: AdminOverview; children: ReactNode; grid?: boolean };

// Every admin page: its title, the period picker and live switch when it shows overview numbers, then its panels (two across on wide screens).
export function AdminFrame({ title, data, children, grid = true }: AdminFrameProps) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-4">
        <h1 className="text-display">{title}</h1>
        {data ? <AdminToolbar period={data.period} generatedAt={data.generatedAt} /> : null}
      </div>
      {grid ? <div className="grid gap-3 lg:grid-cols-2 2xl:grid-cols-3">{children}</div> : children}
    </div>
  );
}
