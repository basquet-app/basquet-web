import { OG } from "@/constants/og-theme";
import { OgLogo } from "./OgLogo";

export type DsCardProps = {
  /** The pill top right: who made, shared or sent it. */
  pill?: { label: string; image?: string; initial?: string };
  title: string;
  /** The big number and the small words beside it, e.g. "+12.4%" "1Y". */
  hero: { value: string; color: string; suffix?: string };
  stocks: { label: string; logo?: string; weight?: number }[];
  footer: string;
};

const BACKGROUND = `radial-gradient(circle at 0% 0%, ${OG.glow} 0%, transparent 55%), radial-gradient(circle at 100% 100%, ${OG.glow2} 0%, transparent 50%)`;

function Pill({ label, image, initial }: NonNullable<DsCardProps["pill"]>) {
  const face = { width: 40, height: 40, borderRadius: 20 };
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 18px 6px 6px", borderRadius: 999, background: OG.glass2, border: `1px solid ${OG.glassLine}`, fontSize: 22, fontWeight: 600 }}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only
        <img src={image} width={40} height={40} style={face} alt="" />
      ) : (
        <div style={{ ...face, display: "flex", alignItems: "center", justifyContent: "center", background: OG.surface, color: OG.ink2, fontSize: 18 }}>{(initial ?? label.replace(/^\W+/, "")).charAt(0).toUpperCase()}</div>
      )}
      {label}
    </div>
  );
}

// The design system's ShareCard (1200×630): wordmark and a pill, a title, one giant number with its context, logo balls sized by weight.
export function DsCard({ pill, title, hero, stocks, footer }: DsCardProps) {
  const top = stocks.slice(0, 6);
  const maxW = Math.max(1, ...top.map((s) => s.weight ?? 1));
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", color: OG.ink, fontFamily: "Inter", backgroundColor: OG.canvas, backgroundImage: BACKGROUND }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <OgLogo size={40} />
        {pill ? <Pill {...pill} /> : null}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", fontSize: 64, lineHeight: "68px", fontWeight: 600, letterSpacing: -2.2 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, fontSize: 156, lineHeight: "150px", fontWeight: 600, letterSpacing: -7.8, color: hero.color }}>
          {hero.value}
          {hero.suffix ? <span style={{ fontSize: 28, letterSpacing: 0, color: OG.ink2 }}>{hero.suffix}</span> : null}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          {top.map((s, i) => {
            // Balls sized by weight, as in the design system: 40px for the smallest up to 72px for the biggest.
            const d = Math.round(40 + 32 * Math.sqrt((s.weight ?? 1) / maxW));
            const ring = { width: d, height: d, borderRadius: d / 2, marginLeft: i ? -8 : 0, border: `2px solid ${OG.surface}` };
            return s.logo ? (
              // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only
              <img key={s.label} src={s.logo} width={d} height={d} style={{ ...ring, background: OG.ink }} alt="" />
            ) : (
              <div key={s.label} style={{ ...ring, display: "flex", alignItems: "center", justifyContent: "center", background: OG.stocks[i % OG.stocks.length], color: OG.onLime, fontSize: d / 2.6, fontWeight: 700 }}>
                {s.label.charAt(0)}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: OG.ink2 }}>{footer}</div>
      </div>
    </div>
  );
}
