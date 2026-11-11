import { cn } from "@/lib/cn";

// The filled box text and select fields share.
export const fieldBox = (error?: boolean) =>
  cn("flex h-12 items-center gap-2 rounded-sm border bg-glass-2 px-4 shadow-hairline transition-colors focus-within-ring", error ? "border-down" : "border-transparent hover:bg-glass-3");

export const FIELD_LABEL = "text-small font-medium text-ink-2";
