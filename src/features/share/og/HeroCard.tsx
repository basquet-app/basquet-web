import { OG } from "@/constants/og-theme";
import { Ball } from "./Ball";
import { BACKDROP, GLASS_CHIP, LIME_PILL, SPHERE_SHINE } from "./glass";
import { OgLogo } from "./OgLogo";
import { Sparkline } from "./Sparkline";

export type HeroCardProps = {
  /** Who it's about, shown as a chip at the top: "@nia bought". */
  who?: { name: string; avatar?: string; line: string };
  /** The basket (or idea) the number belongs to. */
  basket: { name: string; tickers: string[]; logos: (string | undefined)[] };
  /** The one big number, e.g. "+12.4%" or "$25", and what it means. */
  hero: { value: string; tone: "up" | "down" | "lime"; label: string };
  series?: number[];
  cta: string;
};

const W = 1200;
const H = 630;
const PAD = 64;
// Where the basket's biggest stocks float on the right, largest first, overlapping like balls in a bowl.
const ORBS = [
  { x: 860, y: 150, size: 190 },
  { x: 790, y: 290, size: 130 },
  { x: 1000, y: 285, size: 120 },
  { x: 1030, y: 125, size: 86 },
];

// The share card, built like a trading P&L card: one huge number, the basket it belongs to, its chart, who and a lime action.
export function HeroCard({ who, basket, hero, series = [], cta }: HeroCardProps) {
  const color = hero.tone === "down" ? OG.down : OG.lime;
  const size = hero.value.length > 7 ? 150 : 184;
  return (
    <div style={{ width: W, height: H, position: "relative", display: "flex", color: OG.ink, fontFamily: "Inter", ...BACKDROP }}>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, display: "flex", opacity: 0.85 }}>
        <Sparkline values={series} width={W} height={150} color={color} />
      </div>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, padding: `52px ${PAD}px 52px`, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {who ? (
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "8px 22px 8px 8px", borderRadius: 999, ...GLASS_CHIP, fontSize: 26, fontWeight: 600 }}>
              <Ball label={who.name} logo={who.avatar} size={44} i={0} />
              <span>{who.line}</span>
            </div>
          ) : (
            <div style={{ display: "flex" }} />
          )}
          <OgLogo size={32} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 44 }}>
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1, maxWidth: 680, overflow: "hidden", whiteSpace: "nowrap" }}>{basket.name}</span>
        </div>
        <div style={{ display: "flex", fontSize: size, fontWeight: 700, letterSpacing: -size * 0.05, lineHeight: 1, color, marginTop: 10, textShadow: `0 0 60px ${color}55` }}>{hero.value}</div>
        <div style={{ display: "flex", fontSize: 28, fontWeight: 600, color: OG.ink2, marginTop: 8 }}>{hero.label}</div>
      </div>
      {/* Smaller balls first, so the biggest stock sits on top of the pile. */}
      {basket.tickers
        .slice(0, ORBS.length)
        .map((t, i) => ({ t, i }))
        .reverse()
        .map(({ t, i }) => (
          <div key={t} style={{ position: "absolute", left: ORBS[i]!.x, top: ORBS[i]!.y, display: "flex", borderRadius: 999, boxShadow: "0 28px 50px rgba(0,0,0,0.65)" }}>
            <Ball label={t} logo={basket.logos[i]} size={ORBS[i]!.size} i={i} />
            <div style={{ position: "absolute", top: 0, left: 0, width: ORBS[i]!.size, height: ORBS[i]!.size, borderRadius: 999, ...SPHERE_SHINE }} />
          </div>
        ))}
      <div style={{ position: "absolute", right: PAD, bottom: 52, height: 72, display: "flex", alignItems: "center", gap: 14, padding: "0 30px", borderRadius: 999, ...LIME_PILL, color: OG.onLime, fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>
        <span style={{ whiteSpace: "nowrap" }}>{cta}</span>
        <span style={{ fontSize: 30 }}>→</span>
      </div>
    </div>
  );
}
