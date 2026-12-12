import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import { cn } from "@/lib/cn";

export type StatusTone = "done" | "pending" | "failed";

const TONES = { done: ["up", "check"], pending: ["pending", undefined], failed: ["down", "x"] } as const;
const LINES = { done: ["text-lime", "bg-lime text-on-lime", "check"], pending: ["text-amber", "bg-amber text-canvas", "repeat"], failed: ["text-down", "bg-down text-on-down", "x"] } as const;

// Completed in lime, still running in amber, failed in red; as a pill, or as a mark and word under a detail's amount.
export function StatusPill({ tone, label, plain }: { tone: StatusTone; label: string; plain?: boolean }) {
  if (plain) {
    const [ink, chip, icon] = LINES[tone];
    return (
      <span className={cn("flex items-center gap-2 text-lead font-semibold", ink)}>
        <span aria-hidden className={cn("grid size-6 place-items-center rounded-full", chip)}>
          <Icon name={icon} size={14} strokeWidth={3} />
        </span>
        {label}
      </span>
    );
  }
  const [tagTone, icon] = TONES[tone];
  return (
    <Tag tone={tagTone} icon={icon}>
      {label}
    </Tag>
  );
}
