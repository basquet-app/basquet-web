import { OG } from "@/constants/og-theme";
import { BALL_RING, GLASS_TILE } from "./glass";

export type TileItem = { label: string; logo?: string; weight?: number };
export type TileProps = { title: string; titleImage?: string; items: TileItem[] };

const ROWS = 5;

export function Ball({ label, logo, size, i }: { label: string; logo?: string; size: number; i: number }) {
  const box = { width: size, height: size, borderRadius: size / 2, flexShrink: 0, ...BALL_RING };
  // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only
  if (logo) return <img src={logo} width={size} height={size} style={{ ...box, background: OG.ink }} alt="" />;
  return <div style={{ ...box, display: "flex", alignItems: "center", justifyContent: "center", background: OG.stocks[i % OG.stocks.length], color: OG.onLime, fontSize: size / 2.4, fontWeight: 700 }}>{label.charAt(0)}</div>;
}

// The front glass card: who or what it is, then each stock with its share of the basket, then the whole mix as one bar.
export function GlassTile({ title, titleImage, items }: TileProps) {
  const total = items.reduce((s, it) => s + (it.weight ?? 1), 0) || 1;
  const pct = (it: TileItem) => ((it.weight ?? 1) / total) * 100;
  const weighted = items.some((it) => it.weight != null);
  const shown = items.slice(0, ROWS);
  return (
    <div style={{ width: 430, display: "flex", flexDirection: "column", gap: 18, padding: 28, borderRadius: 36, ...GLASS_TILE }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {titleImage ? (
          <Ball label={title} logo={titleImage} size={48} i={0} />
        ) : (
          <div style={{ display: "flex" }}>
            {items.slice(0, 3).map((it, i) => (
              <div key={it.label} style={{ display: "flex", marginLeft: i ? -14 : 0 }}>
                <Ball label={it.label} logo={it.logo} size={44} i={i} />
              </div>
            ))}
          </div>
        )}
        <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.8, whiteSpace: "nowrap", overflow: "hidden" }}>{title}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {shown.map((it, i) => (
          <div key={it.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <Ball label={it.label} logo={it.logo} size={34} i={i} />
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 21, fontWeight: 700, letterSpacing: 0.4 }}>
                <span>{it.label}</span>
                {weighted ? <span style={{ color: OG.ink2, fontWeight: 600 }}>{Math.round(pct(it))}%</span> : null}
              </div>
              {weighted ? (
                <div style={{ display: "flex", height: 5, borderRadius: 3, background: "rgba(255,255,255,0.08)" }}>
                  <div style={{ width: `${Math.max(4, pct(it))}%`, height: 5, borderRadius: 3, background: OG.lime }} />
                </div>
              ) : null}
            </div>
          </div>
        ))}
        {items.length > ROWS ? <span style={{ fontSize: 18, fontWeight: 600, color: OG.ink2 }}>+{items.length - ROWS} more</span> : null}
      </div>
    </div>
  );
}
