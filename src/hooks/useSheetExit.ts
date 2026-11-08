"use client";

import { useCallback, useRef, type RefObject } from "react";
import { PHONE_QUERY } from "@/constants/breakpoints";

const EXIT_MS = 240;
const REDUCED = "(prefers-reduced-motion: reduce)";

/** Phone bottom sheets slide back down before the dialog closes; elsewhere (or with reduced motion) it closes at once. */
export function useSheetExit(dialog: RefObject<HTMLDialogElement | null>, sheet: RefObject<HTMLElement | null>) {
  const leaving = useRef(false);

  return useCallback(
    (after?: () => void) => {
      const el = dialog.current;
      if (!el || leaving.current) return;
      const finish = () => {
        // Close first so the sheet doesn't flash back up when the closing style comes off.
        el.close();
        sheet.current?.removeAttribute("data-closing");
        leaving.current = false;
        after?.();
      };
      if (!window.matchMedia(PHONE_QUERY).matches || window.matchMedia(REDUCED).matches) return finish();
      leaving.current = true;
      sheet.current?.setAttribute("data-closing", "");
      window.setTimeout(finish, EXIT_MS);
    },
    [dialog, sheet],
  );
}
