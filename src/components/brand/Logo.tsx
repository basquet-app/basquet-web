import { cn } from "@/lib/cn";
import { LogoMark } from "./LogoMark";

const SIZES = {
  sm: { mark: "size-6.5", word: "text-logo-sm" },
  md: { mark: "size-7", word: "text-logo-md" },
  lg: { mark: "size-7.5", word: "text-logo-lg" },
};

type LogoProps = {
  size?: keyof typeof SIZES;
  className?: string;
};

export function Logo({ size = "md", className }: LogoProps) {
  return (
    <span role="img" aria-label="Basquet" className={cn("inline-flex items-center gap-1.5 text-ink", className)}>
      <LogoMark className={SIZES[size].mark} />
      <span className={cn("font-bold tracking-logo", SIZES[size].word)}>basquet</span>
    </span>
  );
}
