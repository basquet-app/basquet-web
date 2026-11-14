import { OG } from "@/constants/og-theme";
import { Ball } from "./Ball";
import { OgLogo } from "./OgLogo";

export type HeroCardProps = {
  /** One quiet line above, e.g. "@nia bought" or "A gift from @rohan". */
  kicker?: string;
  /** The basket (or idea) the number belongs to. */
  basket: { name: string; tickers: string[]; logos: (string | undefined)[] };
  /** The one big number, e.g. "+12.4%" or "$25", and what it means. */
  hero: { value: string; tone: "up" | "down" | "lime"; label: string };
};

// The share card, kept minimal: who, the basket, one big number and what it means, the wordmark. Nothing else.
export function HeroCard({ kicker, basket, hero }: HeroCardProps) {
  const color = hero.tone === "down" ? OG.down : OG.lime;
  return (
    <div style={{ width: 1200, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: OG.canvas, color: OG.ink, fontFamily: "Inter" }}>
      <OgLogo size={30} />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {kicker ? <div style={{ display: "flex", fontSize: 30, fontWeight: 600, color: OG.ink2 }}>{kicker}</div> : null}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14 }}>
          {basket.tickers.length ? (
            <div style={{ display: "flex" }}>
              {basket.tickers.slice(0, 3).map((t, i) => (
                <div key={t} style={{ display: "flex", marginLeft: i ? -12 : 0 }}>
                  <Ball label={t} logo={basket.logos[i]} size={44} i={i} />
                </div>
              ))}
            </div>
          ) : null}
          <span style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1 }}>{basket.name}</span>
        </div>
        <div style={{ display: "flex", fontSize: 168, fontWeight: 700, letterSpacing: -8, lineHeight: 1, color, marginTop: 20 }}>{hero.value}</div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: OG.ink2, marginTop: 12 }}>{hero.label}</div>
      </div>
    </div>
  );
}
