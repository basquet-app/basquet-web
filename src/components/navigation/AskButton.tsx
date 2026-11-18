"use client";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { useSignedIn } from "@/hooks/useSignedIn";

// Ask sits in the header like the app, not in the tabs; guests have nothing to ask about yet, so it's hidden for them.
export function AskButton() {
  if (!useSignedIn()) return null;
  return (
    <ButtonLink href="/ask" size="sm" icon="sparkle">
      Ask
    </ButtonLink>
  );
}
