import type { Metadata } from "next";
import { EmptyState } from "@/components/data-display/EmptyState";
import { NotifyForm } from "@/features/system/NotifyForm";

export const metadata: Metadata = { title: "Not available yet" };

export default function UnavailablePage() {
  return (
    <EmptyState
      size="page"
      kind="warn"
      icon="globe"
      kicker="Not available yet"
      title="Basquet isn’t in your country yet"
      description="Tokenized stocks aren’t offered where you are right now. Leave your email and we’ll tell you the day we launch there."
    >
      <NotifyForm />
      <p className="text-small text-ink-3">Detected: United Kingdom · Not right? Contact support</p>
    </EmptyState>
  );
}
