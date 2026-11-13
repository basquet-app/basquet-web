import type { ReactNode } from "react";
import { Glyph } from "@/components/ui/Glyph";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";

type EmptyNoteProps = {
  icon: IconName;
  title: string;
  description: string;
  action?: ReactNode;
  /** No card of its own, for use inside a Panel or a popover that already is one. */
  bare?: boolean;
  className?: string;
};

// What a section says when its list is empty: what will appear here and the one useful next step. EmptyState is for whole pages.
export function EmptyNote({ icon, title, description, action, bare = false, className }: EmptyNoteProps) {
  return (
    <div className={cn("flex items-start gap-3", !bare && "rounded-lg border border-line bg-glass p-4", className)}>
      <span className="grid size-11 flex-none place-items-center rounded-full bg-glass-2 text-lime">
        <Glyph icon={icon} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="text-control font-semibold">{title}</p>
        <p className="text-small text-ink-2">{description}</p>
        {action ? <div className="mt-2">{action}</div> : null}
      </div>
    </div>
  );
}
