import { EmptyState } from "@/components/data-display/EmptyState";
import { Button } from "@/components/ui/Button";

// Tokenized stocks are only for eligible people outside the US; everything else in the app stays open.
export function NotEligible({ onContinue }: { onContinue: () => void }) {
  return (
    <EmptyState
      size="page"
      kind="warn"
      icon="globe"
      kicker="Trading not available"
      title="You can’t buy stocks on Basquet"
      description="Basquet’s tokenized stocks are only for people outside the US. You can still browse baskets, follow people and read the feed."
      actions={<Button size="lg" onClick={onContinue}>Continue to Basquet</Button>}
    />
  );
}
