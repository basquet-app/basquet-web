import { EmptyState } from "@/components/data-display/EmptyState";
import { Button } from "@/components/ui/Button";

// Tokenized stocks are only for eligible people outside the US; everything else in the app stays open.
export function NotEligible({ onContinue }: { onContinue: () => void }) {
  return (
    <EmptyState
      size="page"
      kind="warn"
      icon="globe"
      kicker="US persons"
      title="Trading isn’t available for you"
      description="We can’t offer buying, selling or gifts to US persons. You can still browse baskets, follow people and post."
      actions={<Button size="lg" onClick={onContinue}>Continue to Basquet</Button>}
    />
  );
}
