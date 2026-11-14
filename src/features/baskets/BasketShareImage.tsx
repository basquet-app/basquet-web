import { OG } from "@/constants/og-theme";
import { isCurated } from "@/lib/curated";
import { atHandle } from "@/lib/identity";
import { returnPeriod } from "@/lib/return-period";
import type { Basket } from "@/types/basket";

type BasketShareImageProps = { basket: Basket; logos: (string | undefined)[]; avatar?: string };

// The design system's ShareCard (1200×630) as an image, with its Backdrop's smoke top left and lime ember bottom right. next/og only understands inline styles, so this one file uses them.
export function BasketShareImage({ basket, logos, avatar }: BasketShareImageProps) {
  const up = basket.returnPct >= 0;
  const top = basket.allocation.slice(0, 6);
  const maxW = Math.max(1, ...top.map((a) => a.weight || 1));
  const handle = atHandle(basket.curator.handle) || basket.curator.name;
  return (
    <div style={{ width: "100%", height: "100%", position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "56px 64px", color: OG.ink, fontFamily: "Inter", backgroundColor: OG.canvas, backgroundImage: `radial-gradient(circle at 0% 0%, ${OG.glow} 0%, transparent 55%), radial-gradient(circle at 100% 100%, ${OG.glow2} 0%, transparent 50%)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg width="44" height="44" viewBox="0 0 48 48">
            <path fill={OG.ink} d="M6 22.5h36a18 18 0 0 1-36 0z" />
            <circle fill={OG.lime} cx="14.5" cy="14.5" r="6.5" />
            <circle fill={OG.ink} cx="27" cy="16" r="5" />
            <circle fill={OG.ink} cx="37" cy="17.5" r="3.5" />
          </svg>
          <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1 }}>basquet</span>
        </div>
        {/* Basquet's own baskets don't name a maker, matching the basket page. */}
        {isCurated(basket) ? null : (
          <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 18px 6px 6px", borderRadius: 999, background: OG.glass2, border: `1px solid ${OG.glassLine}`, fontSize: 22, fontWeight: 600 }}>
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only
              <img src={avatar} width={40} height={40} style={{ borderRadius: 20 }} alt="" />
            ) : (
              <div style={{ width: 40, height: 40, borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", background: OG.surface, color: OG.ink2, fontSize: 18 }}>{basket.curator.name.charAt(0).toUpperCase()}</div>
            )}
            {handle}
          </div>
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ fontSize: 64, lineHeight: "68px", fontWeight: 600, letterSpacing: -2.2 }}>{basket.name}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, fontSize: 156, lineHeight: "150px", fontWeight: 600, letterSpacing: -7.8, color: up ? OG.up : OG.down }}>
          <span style={{ fontSize: 78 }}>{up ? "↑" : "↓"}</span>
          {`${Math.abs(basket.returnPct).toFixed(1)}%`}
          <span style={{ fontSize: 28, letterSpacing: 0, color: OG.ink2 }}>{returnPeriod(basket)}</span>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          {top.map((a, i) => {
            // Balls sized by weight, as in the design system: 40px for the smallest up to 72px for the biggest.
            const d = Math.round(40 + 32 * Math.sqrt((a.weight || 1) / maxW));
            const ring = { width: d, height: d, borderRadius: d / 2, marginLeft: i ? -8 : 0, border: `2px solid ${OG.surface}` };
            return logos[i] ? (
              // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only
              <img key={a.label} src={logos[i]} width={d} height={d} style={{ ...ring, background: OG.ink }} alt="" />
            ) : (
              <div key={a.label} style={{ ...ring, display: "flex", alignItems: "center", justifyContent: "center", background: OG.stocks[i % OG.stocks.length], color: OG.onLime, fontSize: d / 2.6, fontWeight: 700 }}>
                {a.label.charAt(0)}
              </div>
            );
          })}
        </div>
        <div style={{ display: "flex", fontSize: 20, fontWeight: 600, color: OG.ink2 }}>Tokenized stocks on Base</div>
      </div>
    </div>
  );
}
