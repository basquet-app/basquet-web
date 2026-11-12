import { EmptyState } from "@/components/data-display/EmptyState";
import { SUPPORT_EMAIL } from "@/constants/copy";

// Intl throws on a code that isn't shaped like a region, and the code comes from the URL.
function countryName(code: string) {
  try {
    return new Intl.DisplayNames(["en"], { type: "region", fallback: "none" }).of(code.toUpperCase());
  } catch {
    return undefined;
  }
}

export async function UnavailableReason({ params }: { params: Promise<{ reason?: string; country?: string }> }) {
  const { reason, country } = await params;
  const unknown = reason !== "blocked";
  const detected = country ? countryName(country) : undefined;
  return (
    <EmptyState
      size="page"
      kind="warn"
      icon="globe"
      kicker="Not available here"
      title={unknown ? "We couldn’t confirm where you are" : "Basquet isn’t available in your country"}
      description={
        unknown
          ? "Tokenized stocks are only offered in some countries, so we check your location first. Turn off any VPN or proxy and reload."
          : "Tokenized stocks aren’t offered where you are, including to anyone in the US."
      }
    >
      <p className="text-small text-ink-3">
        {detected ? `Detected: ${detected} · ` : ""}Not right? Email <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </EmptyState>
  );
}
