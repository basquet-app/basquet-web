"use client";

import { useCurrentUser } from "@/hooks/useCurrentUser";
import type { PostSubject } from "@/types/social";
import { BuyButton } from "./BuyButton";

// Buy what someone else bought, in one tap: opens Buy for that basket. Not on your own trades or on stocks.
export function CopyButton({ subject, authorHandle }: { subject: PostSubject; authorHandle?: string }) {
  const me = useCurrentUser();
  if (subject.type !== "basket" || (authorHandle && authorHandle === me.handle)) return null;
  return (
    <BuyButton basketId={subject.id} variant="tertiary" size="sm" icon="copy-trade" aria-label={`Copy ${subject.name}`}>
      Copy
    </BuyButton>
  );
}
