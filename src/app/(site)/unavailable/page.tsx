import type { Metadata } from "next";
import { Suspense } from "react";
import { EmptyState } from "@/components/data-display/EmptyState";
import { UnavailableReason } from "@/features/system/UnavailableReason";

export const metadata: Metadata = { title: "Not available here" };

type Props = { searchParams: Promise<{ reason?: string; country?: string }> };

// Shown by the proxy (with status 451) to anyone in a blocked country or whose location can't be checked.
// The proxy rewrites, so the address bar keeps the page they asked for; the reason arrives in the rewritten search params.
export default function UnavailablePage({ searchParams }: Props) {
  return (
    <Suspense fallback={<EmptyState size="page" kind="warn" icon="globe" kicker="Not available here" title="Basquet isn’t available here" description="Tokenized stocks are only offered in some countries." />}>
      <UnavailableReason params={searchParams} />
    </Suspense>
  );
}
