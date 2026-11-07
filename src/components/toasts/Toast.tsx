import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { ToastKind } from "@/types/ui";
import { TOAST_SURFACE } from "./toast-surface";

type ToastProps = {
  kind: ToastKind;
  title: string;
  description?: string;
  onDismiss?: () => void;
  surface?: boolean;
};

export function Toast({ kind, title, description, onDismiss, surface = true }: ToastProps) {
  return (
    <div
      data-toast
      role={kind === "err" ? "alert" : "status"}
      className={cn("flex w-full max-w-95 items-center gap-3 py-3 pr-3.5 pl-3", surface && TOAST_SURFACE[kind])}
    >
      <span aria-hidden className={cn("grid size-6 flex-none place-items-center rounded-full", kind === "err" ? "bg-down-soft text-down" : "bg-lime text-on-lime")}>
        <Icon name={kind === "err" ? "alert" : "check"} size={14} strokeWidth={2.5} />
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-control font-semibold">{title}</div>
        {description ? <div className="text-small text-ink-2">{description}</div> : null}
      </div>
      {onDismiss ? (
        <button type="button" aria-label="Dismiss" onClick={onDismiss} className="grid size-8 place-items-center rounded-full text-ink-3 transition-colors hover:bg-glass-2 hover:text-ink focus-ring">
          <Icon name="x" size={16} />
        </button>
      ) : null}
    </div>
  );
}
