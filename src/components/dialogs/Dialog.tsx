"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  tone?: "default" | "error";
  dismissible?: boolean;
  /** "md" and "lg" are left-aligned sheets for full flows like building a basket. */
  size?: "sm" | "md" | "lg";
  children: ReactNode;
};

const SIZES = { sm: "w-dialog", md: "w-dialog-md", lg: "w-dialog-lg" };

export function Dialog({ open, onClose, label, tone = "default", dismissible = true, size = "sm", children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        if (dismissible) onClose();
      }}
      onClick={(e) => {
        if (dismissible && e.target === e.currentTarget) onClose();
      }}
      className={cn("m-auto max-h-dialog overflow-hidden bg-transparent p-0 text-ink backdrop:bg-scrim", SIZES[size])}
    >
      {/* The glass lives on this wrapper: glass utilities set position: relative, which would unpin the modal. */}
      <div className={cn("max-h-dialog overflow-hidden rounded-xl", tone === "error" ? "glass-strong tone-error" : "glass-strong glass-rim")}>
        {tone === "error" ? <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-down" /> : null}
        {dismissible ? (
          <span className={cn("absolute z-10", size === "sm" ? "top-4 right-4" : "top-5 right-5 sm:top-6 sm:right-6")}>
            <Button variant="tertiary" size="sm" icon="x" aria-label="Close" onClick={onClose} />
          </span>
        ) : null}
        <div
          className={cn(
            "flex max-h-dialog flex-col overflow-y-auto overscroll-contain",
            size === "sm" ? "items-center gap-3.5 px-6 pt-9 pb-7 text-center sm:px-8" : "gap-5 p-5 text-left sm:p-6",
          )}
        >
          {children}
        </div>
      </div>
    </dialog>
  );
}
