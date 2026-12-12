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
  pinActions?: boolean;
};

export function StatusDialog({ open, onClose, kind, icon, kicker, title, description, details, dismissible, visual, children, actions, pinActions }: StatusDialogProps) {
  const buttons = <div className={cn("flex w-full gap-2.5 [&>*]:flex-1", !pinActions && "mt-2.5 max-sm:flex-col-reverse max-sm:[&>*]:flex-none")}>{actions}</div>;
  const error = kind === "err";
  return (
    <Dialog open={open} onClose={onClose} label={title} dismissible={dismissible} footer={pinActions ? buttons : undefined}>
      {visual ?? <StatusIcon kind={kind} icon={icon} />}
      {kicker ? <Kicker tone={error ? "error" : "muted"}>{kicker}</Kicker> : null}
      <h2 className={cn("max-w-full wrap-anywhere text-balance", error ? "text-heading" : "text-status")}>{title}</h2>
      <p className="max-w-85 text-body text-balance text-ink-2">{description}</p>
      {details ? <DetailRows rows={details} /> : null}
      {children}
      {!pinActions && buttons}
    </Dialog>
  );
}
