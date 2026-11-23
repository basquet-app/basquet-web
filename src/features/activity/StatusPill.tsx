import { Tag } from "@/components/ui/Tag";

export type StatusTone = "done" | "pending" | "failed";

const TONES = { done: ["up", "check"], pending: ["pending", undefined], failed: ["down", "x"] } as const;

// Completed in lime, still running in amber, failed in red.
export function StatusPill({ tone, label }: { tone: StatusTone; label: string }) {
  const [tagTone, icon] = TONES[tone];
  return (
    <Tag tone={tagTone} icon={icon}>
      {label}
    </Tag>
  );
}
