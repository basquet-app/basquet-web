"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { SheetHandle } from "@/components/dialogs/SheetHandle";
import { useSheetDrag } from "@/hooks/useSheetDrag";
import { useSheetExit } from "@/hooks/useSheetExit";
import { PHONE_QUERY } from "@/constants/breakpoints";
import { cn } from "@/lib/cn";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  label: string;
  dismissible?: boolean;
  /** "md" and "lg" are left-aligned sheets for full flows like building a basket. */
  size?: "sm" | "md" | "lg";
  /** Still closes on Esc and backdrop click, just without the X (e.g. the search window). */
  hideClose?: boolean;
  /** Also show a close button alongside the drag handle. */
  phoneClose?: boolean;
  /** Focus the first field on open even on phones, where that pops the keyboard (e.g. search). */
  focusField?: boolean;
  footer?: ReactNode;
  children: ReactNode;
};

const SIZES = { sm: "w-dialog", md: "w-dialog-md", lg: "w-dialog-lg" };

/** Centred on tablet and desktop; on phones it is a bottom sheet you can drag down to close. */
export function Dialog({ open, onClose, label, dismissible = true, size = "sm", hideClose = false, phoneClose = false, focusField = false, footer, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const exit = useSheetExit(ref, sheet);
  // Every way the user closes it (drag, backdrop, Esc, X) slides the sheet down first on phones.
  const dismiss = () => exit(onClose);
  const { reset, ...drag } = useSheetDrag(sheet, dismiss);

  // Next can hide a route without removing its DOM. A hidden modal still makes the next page inert.
  useLayoutEffect(() => {
    const dialog = ref.current;
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      reset();
      el.showModal();
      if (window.matchMedia(PHONE_QUERY).matches) {
        // showModal focuses the first field and scrolls to it while the sheet is still below the screen, which made it bounce.
        // Refocus without scrolling: the field when typing is the point (search), else the sheet so the keyboard stays down.
        const field = focusField ? sheet.current?.querySelector<HTMLElement>("input, textarea") : null;
        (field ?? sheet.current)?.focus({ preventScroll: true });
        el.scrollTop = 0;
      }
    }
    if (!open && el.open) exit();
  }, [open, reset, focusField, exit]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(e) => {
        e.preventDefault();
        if (dismissible) dismiss();
      }}
      onClick={(e) => {
        if (dismissible && e.target === e.currentTarget) dismiss();
      }}
      className={cn(
        // Not clipped: the card's soft shadow would otherwise be cut into hard square edges at the dialog box. The card scrolls itself.
        "m-auto max-h-dialog overflow-visible bg-transparent p-0 text-ink backdrop:bg-scrim",
        SIZES[size],
        // On phones the dialog box must not clip: the sheet slides up from below it, and a clipping box also became scrollable.
        "max-sm:mx-0 max-sm:mt-auto max-sm:mb-0 max-sm:max-h-sheet max-sm:w-full max-sm:max-w-full max-sm:overflow-visible",
      )}
    >
      {/* The glass lives on this wrapper: glass utilities set position: relative, which would unpin the modal. */}
      <div
        ref={sheet}
        tabIndex={-1}
        className="flex flex-col outline-none max-h-dialog translate-y-sheet-drag overflow-hidden rounded-xl glass-strong glass-rim transition-transform duration-200 ease-snappy data-dragging:transition-none max-sm:max-h-sheet max-sm:animate-sheet-up max-sm:rounded-b-none max-sm:data-closing:animate-sheet-down"
      >
        {dismissible ? <SheetHandle {...drag} /> : null}
        {dismissible && !hideClose ? (
          <span className={cn("absolute z-10", !phoneClose && "max-sm:hidden", size === "sm" ? "top-4 right-4" : "top-5 right-5 sm:top-6 sm:right-6")}>
            <Button variant="tertiary" size="sm" icon="x" aria-label="Close" onClick={dismiss} />
          </span>
        ) : null}
        <div
          className={cn(
            "flex max-h-dialog flex-col overflow-y-auto overscroll-contain max-sm:max-h-sheet max-sm:pb-safe-sheet",
            footer && "pb-4 max-sm:pb-4",
            size === "sm" ? "items-center gap-3.5 px-6 pt-9 pb-7 text-center sm:px-8" : "gap-5 p-5 text-left max-sm:pt-8 sm:p-6",
          )}
        >
          {children}
        </div>
        {footer && <div className="shrink-0 border-t border-line px-6 pt-3 pb-4 max-sm:pb-safe-sheet">{footer}</div>}
      </div>
    </dialog>
  );
}
