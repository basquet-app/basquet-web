"use client";

import { useRef, type PointerEvent, type RefObject } from "react";

const CLOSE_DISTANCE = 96;
const CLOSE_VELOCITY = 0.6;

/** Drag a bottom sheet down by its handle; far or fast enough closes it, otherwise it springs back. */
export function useSheetDrag(sheet: RefObject<HTMLElement | null>, onClose: () => void) {
  const start = useRef<{ y: number; t: number } | null>(null);

  // The offset is gesture-driven, so it goes through a CSS variable the translate-y-sheet-drag utility reads.
  const setOffset = (px: number) => sheet.current?.style.setProperty("--sheet-drag", `${px}px`);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    start.current = { y: e.clientY, t: e.timeStamp };
    e.currentTarget.setPointerCapture(e.pointerId);
    sheet.current?.setAttribute("data-dragging", "");
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (start.current) setOffset(Math.max(0, e.clientY - start.current.y));
  };

  const onPointerUp = (e: PointerEvent<HTMLElement>) => {
    if (!start.current) return;
    const dy = e.clientY - start.current.y;
    const velocity = dy / Math.max(1, e.timeStamp - start.current.t);
    start.current = null;
    sheet.current?.removeAttribute("data-dragging");
    if (dy > CLOSE_DISTANCE || velocity > CLOSE_VELOCITY) onClose();
    else setOffset(0);
  };

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp, reset: () => setOffset(0) };
}
