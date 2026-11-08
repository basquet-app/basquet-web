import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { PRESSABLE } from "./motion";

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  pressed?: boolean;
  /** White instead of lime when pressed, e.g. next to a red Sell action. */
  neutral?: boolean;
};

export function Chip({ pressed = false, neutral = false, className, children, ...rest }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        "h-9 rounded-full px-4 text-control font-semibold tabular-nums focus-ring disabled:opacity-45",
        PRESSABLE,
        pressed ? (neutral ? "bg-paper text-on-paper" : "bg-lime text-on-lime") : "bg-glass-2 text-ink shadow-hairline hover:bg-glass-3 active:bg-glass-3",
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
