import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "tertiary" | "ghost" | "danger" | "contrast";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap select-none " +
  "transition duration-150 ease-snappy focus-ring not-disabled:active:scale-97 " +
  "disabled:cursor-not-allowed disabled:opacity-45";

const VARIANTS: Record<ButtonVariant, string> = {
  // Disabled primary turns neutral grey instead of a faded, muddy lime.
  primary: "bg-lime text-on-lime not-disabled:hover:bg-lime-strong not-disabled:active:bg-lime-pressed disabled:bg-glass-2 disabled:text-ink-3 disabled:opacity-100",
  secondary: "bg-paper text-on-paper not-disabled:hover:opacity-90 not-disabled:active:opacity-80",
  tertiary: "bg-glass-2 text-ink shadow-hairline not-disabled:hover:bg-glass-3 not-disabled:active:bg-glass-3",
  ghost: "bg-transparent text-ink not-disabled:hover:bg-glass-2 not-disabled:active:bg-glass-3",
  danger: "bg-down text-on-down not-disabled:hover:opacity-90 not-disabled:active:opacity-80",
  contrast: "bg-on-lime text-lime not-disabled:hover:opacity-90 not-disabled:active:opacity-80",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-small",
  md: "h-12 px-5 text-body",
  lg: "h-14 px-6 text-lead",
};

const ICON_ONLY: Record<ButtonSize, string> = {
  sm: "w-9 px-0",
  md: "w-12 px-0",
  lg: "w-14 px-0",
};

export const ICON_SIZE: Record<ButtonSize, number> = { sm: 16, md: 20, lg: 20 };

type ButtonClassOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  block?: boolean;
  iconOnly?: boolean;
  className?: string;
};

export function buttonClasses({ variant = "primary", size = "md", block, iconOnly, className }: ButtonClassOptions) {
  return cn(BASE, VARIANTS[variant], SIZES[size], iconOnly && ICON_ONLY[size], block && "flex w-full", className);
}

/** For quiet icon buttons (Back, the ⋯ menus): no hover fill, just a dim. */
export const NO_HOVER_FILL = "not-disabled:hover:bg-transparent not-disabled:hover:opacity-70 not-disabled:active:bg-transparent";
