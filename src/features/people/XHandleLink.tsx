import { BrandIcon } from "@/components/ui/BrandIcon";
import { atHandle } from "@/lib/identity";

// Their connected X account as a small pill; it opens their X profile in a new tab.
export function XHandleLink({ handle }: { handle: string }) {
  return (
    <a
      href={`https://x.com/${encodeURIComponent(handle)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${atHandle(handle)} on X`}
      className="inline-flex flex-none items-center gap-1.5 rounded-full bg-glass-2 px-2.5 py-1 text-small font-semibold text-ink shadow-hairline transition-colors hover:bg-glass-3 focus-ring"
    >
      <BrandIcon name="x" size={12} />
      {handle}
    </a>
  );
}
