import type { PointerEventHandler } from "react";

type SheetHandleProps = {
  onPointerDown: PointerEventHandler<HTMLElement>;
  onPointerMove: PointerEventHandler<HTMLElement>;
  onPointerUp: PointerEventHandler<HTMLElement>;
  onPointerCancel: PointerEventHandler<HTMLElement>;
};

/** The grab bar on a phone bottom sheet: drag it down to close. Hidden from sm up, where dialogs are centred. */
export function SheetHandle(handlers: SheetHandleProps) {
  return (
    <div aria-hidden className="absolute inset-x-0 top-0 z-10 flex h-7 cursor-grab touch-none justify-center pt-2.5 active:cursor-grabbing sm:hidden" {...handlers}>
      <span className="h-1 w-10 rounded-full bg-ink-3" />
    </div>
  );
}
