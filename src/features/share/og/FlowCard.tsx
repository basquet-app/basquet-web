import { OG } from "@/constants/og-theme";
import { FlowLines } from "./FlowLines";
import { BACKDROP, BALL_RING, GLASS_PILL, LIME_PILL } from "./glass";
import { OgLogo } from "./OgLogo";

export type FlowItem = { label: string; logo?: string };
export type FlowCardProps = {
  /** White words, then lime words: "Six stocks." "One tap." */
  lead: string;
  accent: string;
  /** One quiet line under the headline, e.g. the return and its period. */
  sub?: string;
  items: FlowItem[];
  cta: { label: string; logos: (string | undefined)[] };
};

const W = 1200;
const H = 630;
const PAD_X = 64;
const PILL_W = 200;
const PILL_H = 48;
const CTA_X = 700;
const CTA_H = 80;

function Ball({ item, size, i }: { item: FlowItem; size: number; i: number }) {
  const box = { width: size, height: size, borderRadius: size / 2, flexShrink: 0, ...BALL_RING };
  // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only
  if (item.logo) return <img src={item.logo} width={size} height={size} style={{ ...box, background: OG.ink }} alt="" />;
  return <div style={{ ...box, display: "flex", alignItems: "center", justifyContent: "center", background: OG.stocks[i % OG.stocks.length], color: OG.onLime, fontSize: size / 2.4, fontWeight: 700 }}>{item.label.charAt(0)}</div>;
}

// The share card style: a two-tone headline, the stocks as pills on the left flowing into one lime action on the right.
export function FlowCard({ lead, accent, sub, items, cta }: FlowCardProps) {
  const rows = items.slice(0, 6);
  const top = sub ? 196 : 160;
  const bottom = H - 44;
  const gap = Math.min(16, (bottom - top - rows.length * PILL_H) / Math.max(1, rows.length - 1));
  const block = rows.length * PILL_H + (rows.length - 1) * gap;
  const first = top + (bottom - top - block) / 2;
  const ys = rows.map((_, i) => first + i * (PILL_H + gap) + PILL_H / 2);
  const mid = top + (bottom - top) / 2;
  const long = (lead + accent).length > 34;
  return (
    <div style={{ width: W, height: H, position: "relative", display: "flex", color: OG.ink, fontFamily: "Inter", ...BACKDROP }}>
      <FlowLines width={W} height={H} from={ys.map((y) => ({ x: PAD_X + PILL_W, y }))} to={{ x: CTA_X, y: mid }} />
      <div style={{ position: "absolute", left: PAD_X, top: 52, right: PAD_X, display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: long ? 50 : 62, fontWeight: 700, letterSpacing: long ? -1.8 : -2.4, lineHeight: 1.05 }}>
          <span>{lead}&nbsp;</span>
          <span style={{ color: OG.lime }}>{accent}</span>
        </div>
        {sub ? <div style={{ display: "flex", fontSize: 26, fontWeight: 600, color: OG.ink2 }}>{sub}</div> : null}
      </div>
      {rows.map((item, i) => (
        <div
          key={item.label}
          style={{ position: "absolute", left: PAD_X, top: ys[i]! - PILL_H / 2, width: PILL_W, height: PILL_H, display: "flex", alignItems: "center", gap: 12, padding: "0 16px 0 5px", borderRadius: 999, ...GLASS_PILL, fontSize: 22, fontWeight: 700, letterSpacing: 0.5 }}
        >
          <Ball item={item} size={36} i={i} />
          <span style={{ overflow: "hidden", whiteSpace: "nowrap" }}>{item.label}</span>
        </div>
      ))}
      <div style={{ position: "absolute", left: CTA_X, top: mid - CTA_H / 2, height: CTA_H, maxWidth: W - CTA_X - PAD_X + 24, display: "flex", alignItems: "center", gap: 18, padding: "0 32px 0 20px", borderRadius: 999, ...LIME_PILL, color: OG.onLime }}>
        <div style={{ display: "flex" }}>
          {cta.logos.slice(0, 3).map((logo, i) => (
            <div key={i} style={{ display: "flex", marginLeft: i ? -12 : 0, borderRadius: 24 }}>
              <Ball item={{ label: rows[i]?.label ?? "B", logo }} size={44} i={i} />
            </div>
          ))}
        </div>
        <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.6, whiteSpace: "nowrap", overflow: "hidden" }}>{cta.label}</span>
      </div>
      <div style={{ position: "absolute", right: PAD_X, bottom: 40, display: "flex" }}>
        <OgLogo size={34} />
      </div>
    </div>
  );
}
