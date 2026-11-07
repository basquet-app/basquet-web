"use client";

import type { ReactNode } from "react";
import { Kicker } from "@/components/ui/Kicker";
import { StatusIcon, type StatusKind } from "@/components/ui/StatusIcon";
import { DetailRows, type DetailRow } from "@/components/dialogs/DetailRows";
import type { IconName } from "@/constants/icons";
import { cn } from "@/lib/cn";
import { Dialog } from "./Dialog";

type StatusDialogProps = {
  open: boolean;
  onClose: () => void;
  kind: StatusKind;
  icon: IconName;
  kicker?: string;
  title: string;
  description: string;
  details?: DetailRow[];
  dismissible?: boolean;
  visual?: ReactNode;
  children?: ReactNode;
  actions: ReactNode;
};

export function StatusDialog({ open, onClose, kind, icon, kicker, title, description, details, dismissible, visual, children, actions }: StatusDialogProps) {
  const error = kind === "err";
  return (
    <Dialog open={open} onClose={onClose} label={title} tone={error ? "error" : "default"} dismissible={dismissible}>
      {visual ?? <StatusIcon kind={kind} icon={icon} size={error ? "lg" : "md"} />}
      {kicker ? <Kicker tone={error ? "error" : "muted"}>{kicker}</Kicker> : null}
      <h2 className={error ? "text-heading" : "text-status"}>{title}</h2>
      <p className="max-w-85 text-body text-ink-2">{description}</p>
      {details ? <DetailRows rows={details} tone={error ? "error" : "default"} /> : null}
      {children}
      <div className={cn("mt-2.5 flex w-full flex-col-reverse gap-2.5 sm:flex-row", "[&>*]:sm:flex-1")}>{actions}</div>
    </Dialog>
  );
}
