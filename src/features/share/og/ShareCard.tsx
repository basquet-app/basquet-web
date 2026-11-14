import { OG } from "@/constants/og-theme";
import { BACKDROP, GLASS_GHOST, LIME_PILL } from "./glass";
import { GlassTile, type TileItem } from "./GlassTile";
import { OgLogo } from "./OgLogo";

export type ShareCardProps = {
  /** White words, then lime words: "Six stocks." "One tap." */
  lead: string;
  accent: string;
  /** One quiet line under the headline, e.g. the return and its period. */
  sub?: string;
  /** What the glass card on the right is about: a basket's name, or a person. */
  title: string;
  titleImage?: string;
  items: TileItem[];
  cta: string;
};

const W = 1200;
const H = 630;
const PAD = 64;

// A card of the stack behind, the same size as the front one, turned a little further each time.
const ghost = (rotate: number, x: number, y: number) => ({ position: "absolute" as const, top: 0, left: 0, right: 0, bottom: 0, borderRadius: 36, transform: `translate(${x}px, ${y}px) rotate(${rotate}deg)`, ...GLASS_GHOST });

// The share card style: the words and one lime action on the left; on the right the basket itself, a tilted frosted card on a stack.
export function ShareCard({ lead, accent, sub, title, titleImage, items, cta }: ShareCardProps) {
  const long = (lead + accent).length > 30;
  return (
    <div style={{ width: W, height: H, position: "relative", display: "flex", color: OG.ink, fontFamily: "Inter", ...BACKDROP }}>
      <div style={{ position: "absolute", left: PAD, top: 56, bottom: 56, width: 560, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <OgLogo size={32} />
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: long ? 54 : 66, fontWeight: 700, letterSpacing: long ? -1.8 : -2.6, lineHeight: 1.04 }}>
            <span>{lead}</span>
            <span style={{ color: OG.lime }}>{accent}</span>
          </div>
          {sub ? <div style={{ display: "flex", fontSize: 25, fontWeight: 600, color: OG.ink2, lineHeight: 1.3 }}>{sub}</div> : null}
        </div>
        <div style={{ display: "flex" }}>
          <div style={{ height: 72, display: "flex", alignItems: "center", gap: 14, padding: "0 30px", borderRadius: 999, ...LIME_PILL, color: OG.onLime, fontSize: 28, fontWeight: 700, letterSpacing: -0.5 }}>
            <span style={{ whiteSpace: "nowrap" }}>{cta}</span>
            <span style={{ fontSize: 30 }}>→</span>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 680, top: 0, width: 470, height: H, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ position: "relative", display: "flex", transform: "rotate(-3deg)" }}>
          <div style={ghost(12, 30, -10)} />
          <div style={ghost(6, 14, -4)} />
          <GlassTile title={title} titleImage={titleImage} items={items} />
        </div>
      </div>
    </div>
  );
}
