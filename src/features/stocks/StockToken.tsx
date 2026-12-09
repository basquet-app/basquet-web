import { CopyValue } from "@/components/ui/CopyValue";
import { TextLink } from "@/components/ui/TextLink";
import { addressUrl } from "@/lib/explorer";

// The ticker, then the stock's token contract on Base: tap to copy it, or open it on Basescan.
export function StockToken({ ticker, token }: { ticker: string; token?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-ink-3">
      <span className="font-semibold tracking-ticker">{ticker}</span>
      {token ? (
        <>
          <span aria-hidden>·</span>
          <CopyValue value={token} what="Token address" />
          <TextLink href={addressUrl(token)} target="_blank" rel="noreferrer" className="text-small">
            Basescan
          </TextLink>
        </>
      ) : null}
    </div>
  );
}
