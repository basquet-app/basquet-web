import { cn } from "@/lib/cn";

export function Backdrop({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10 overflow-hidden", className)}>
      <span className="blob-primary w-17/20" />
      <span className="blob-secondary" />
    </div>
  );
}
