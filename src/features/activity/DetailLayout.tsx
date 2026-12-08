import type { ReactNode } from "react";
import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import { TwoColumn } from "@/components/layout/TwoColumn";

type DetailLayoutProps = { hero: ReactNode; rows: DetailRow[]; note?: string; actions?: ReactNode; children?: ReactNode };

// Every Activity detail: what happened (and what it traded) on the left, the facts and actions on the right; one column on phones.
export function DetailLayout({ hero, rows, note, actions, children }: DetailLayoutProps) {
  return (
    <TwoColumn
      className="max-w-130 xl:max-w-none"
      main={
        <>
          {hero}
          {children}
          {note ? <p className="px-2 text-center text-caption text-ink-3 xl:px-0 xl:text-left">{note}</p> : null}
        </>
      }
      rail={
        <div className="flex flex-col gap-3">
          <DetailRows rows={rows} />
          {actions}
        </div>
      }
    />
  );
}
