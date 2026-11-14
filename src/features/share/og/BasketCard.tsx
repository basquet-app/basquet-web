import { OG } from "@/constants/og-theme";
import { CardFrame, Logos, toneColor } from "./CardFrame";
import { OgLogo } from "./OgLogo";
import { pctHero } from "./share-copy";

type BasketCardProps = {
  name: string;
  tickers: string[];
  logos: (string | undefined)[];
  pct: number;
  /** "1Y" / "if held since Aug 5". */
  period: string;
  maker?: string;
};

// A basket's card: the basket itself is the headline (its logos and name), with its return underneath.
export function BasketCard({ name, tickers, logos, pct, period, maker }: BasketCardProps) {
  const count = `${tickers.length} ${tickers.length === 1 ? "stock" : "stocks"}`;
  return (
    <CardFrame>
      <OgLogo size={30} />
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <Logos tickers={tickers} logos={logos} size={84} max={5} />
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{name}</div>
      </div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
          <span style={{ fontSize: 64, fontWeight: 700, letterSpacing: -2, color: toneColor(pct) }}>{pctHero(pct).value}</span>
          <span style={{ fontSize: 28, fontWeight: 600, color: OG.ink2 }}>{period}</span>
        </div>
        <span style={{ fontSize: 26, fontWeight: 600, color: OG.ink2 }}>{maker ? `${count} · by ${maker}` : count}</span>
      </div>
    </CardFrame>
  );
}
