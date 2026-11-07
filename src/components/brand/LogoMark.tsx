import { cn } from "@/lib/cn";

type LogoMarkProps = {
  className?: string;
};

export function LogoMark({ className }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("block size-8 flex-none overflow-visible", className)}>
      <path className="fill-ink" d="M6 22.5h36a18 18 0 0 1-36 0z" />
      <circle className="fill-accent" cx={14.5} cy={14.5} r={6.5} />
      <circle className="fill-ink" cx={27} cy={16} r={5} />
      <circle className="fill-ink" cx={37} cy={17.5} r={3.5} />
    </svg>
  );
}
