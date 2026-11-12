import { EmptyState } from "@/components/data-display/EmptyState";
import { SUPPORT_EMAIL } from "@/constants/copy";

const countryName = (code: string) => new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code;

export async function UnavailableReason({ params }: { params: Promise<{ reason?: string; country?: string }> }) {
  const { reason, country } = await params;
  const unknown = reason !== "blocked";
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
        {country ? `Detected: ${countryName(country)} · ` : ""}Not right? Email <a className="underline" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
      </p>
    </EmptyState>
  );
}
