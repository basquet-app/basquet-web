import { OG } from "@/constants/og-theme";
import { CardFrame, Logos } from "./CardFrame";
import { OgLogo } from "./OgLogo";

// The default card: the promise in two lines, what it is, and a row of well-known stocks.
export function SiteCard({ tickers, logos }: { tickers: string[]; logos: (string | undefined)[] }) {
  return (
    <CardFrame>
      <OgLogo size={30} />
      <div style={{ display: "flex", flexDirection: "column", fontSize: 120, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>
        <span>Many stocks.</span>
        <span style={{ color: OG.lime }}>One tap.</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontSize: 30, fontWeight: 600, color: OG.ink2 }}>Baskets of tokenized stocks on Base, from $5</span>
        <Logos tickers={tickers} logos={logos} size={56} max={5} />
      </div>
    </CardFrame>
  );
}
