"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { PostSubject } from "@/types/social";
import { BuyButton } from "./BuyButton";

// Pass the author on social posts to hide Copy on your own posts. Live always opens the basket for review.
export function CopyButton({ subject, authorHandle, plain, compact }: { subject: PostSubject; authorHandle?: string; plain?: boolean; compact?: boolean }) {
  const me = useCurrentUser();
  if (subject.type !== "basket" || (authorHandle && authorHandle === me.handle)) return null;
  const compactStyle = plain
    ? "-mr-2 shrink-0 px-2 text-ink-2 hover:text-ink"
    : "h-8 shrink-0 bg-glass px-3.5 font-medium not-disabled:hover:bg-up-soft not-disabled:hover:text-accent";
  return (
    <BuyButton
      basketId={subject.id}
      className={compact ? compactStyle : undefined}
      variant={plain ? "ghost" : "tertiary"}
      size="sm"
      icon={compact ? undefined : "copy-trade"}
      aria-label={`Copy ${subject.name}`}
    >
      {compact ? "Copy" : "Copy basket"}
    </BuyButton>
  );
}
