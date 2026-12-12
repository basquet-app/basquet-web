import type { ReactNode } from "react";
import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";

type DetailLayoutProps = { hero: ReactNode; rows: DetailRow[]; note?: string; actions?: ReactNode; children?: ReactNode };

// Every Activity detail as one centred column: what happened, what it traded, the facts, then the actions side by side.
export function DetailLayout({ hero, rows, note, actions, children }: DetailLayoutProps) {
  return (
    <div className="mx-auto flex w-full max-w-150 flex-col gap-5 sm:gap-6">
      <div className="activity-receipt">
        {hero}
        <div aria-hidden className="receipt-perforation" />
        {children}
        <DetailRows plain rows={rows} />
      </div>
      {note ? <p className="text-center text-small text-ink-2">{note}</p> : null}
      {actions ? <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">{actions}</div> : null}
    </div>
  );
}
