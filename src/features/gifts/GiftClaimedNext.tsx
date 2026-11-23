import { ButtonLink } from "@/components/ui/ButtonLink";

// After claiming: where the gift is now (or that it's still settling), then the portfolio or the basket.
export function GiftClaimedNext({ basketId, settling }: { basketId: string; settling: boolean }) {
  return (
    <>
      <p role="status" className="text-ink-2">
        {settling ? "It’s being added to your portfolio. It shows there in a moment." : "It’s in your portfolio now."}
      </p>
      <div className="flex flex-col gap-2.5 sm:flex-row sm:[&>*]:flex-1">
        <ButtonLink href="/portfolio" size="lg">Go to portfolio</ButtonLink>
        <ButtonLink href={`/baskets/${basketId}`} size="lg" variant="tertiary">See what’s inside</ButtonLink>
      </div>
    </>
  );
}
