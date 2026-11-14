import { OG } from "@/constants/og-theme";
import { Ball } from "./Ball";
import { CardFrame, Logos, toneColor } from "./CardFrame";
import { OgLogo } from "./OgLogo";
import { pctHero } from "./share-copy";

type TradeCardProps = {
  who: { name: string; handle: string; avatar?: string; verb: string };
  basket: { name: string; tickers: string[]; logos: (string | undefined)[] };
  /** Percent since the trade; null when there isn't enough history yet. */
  pct: number | null;
  caption: string;
};

// A P&L card for a shared trade: who traded, then the return as the headline, then the basket it's on.
export function TradeCard({ who, basket, pct, caption }: TradeCardProps) {
  return (
    <CardFrame>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600 }}>
          <Ball label={who.name} logo={who.avatar} size={52} i={0} />
          <span>@{who.handle}</span>
          <span style={{ color: OG.ink2 }}>{who.verb}</span>
        </div>
        <OgLogo size={30} />
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", fontSize: 210, fontWeight: 700, letterSpacing: -10, lineHeight: 0.95, color: pct == null ? OG.lime : toneColor(pct) }}>{pct == null ? "New" : pctHero(pct).value}</div>
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: OG.ink2, marginTop: 14 }}>{caption}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Logos tickers={basket.tickers} logos={basket.logos} size={48} />
        <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>{basket.name}</span>
      </div>
    </CardFrame>
  );
}
