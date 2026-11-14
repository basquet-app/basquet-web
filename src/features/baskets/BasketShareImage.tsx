import { returnPeriod } from "@/lib/return-period";
import { OG } from "@/constants/og-theme";
import { atHandle } from "@/lib/identity";
import { isCurated } from "@/lib/curated";
import type { Basket } from "@/types/basket";

// The share card as an image. next/og only understands inline styles, so this one file uses them.
export function BasketShareImage({ basket }: { basket: Basket }) {
  const up = basket.returnPct >= 0;
  const top = basket.allocation.slice(0, 6);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: OG.ink, background: `radial-gradient(circle at 85% 10%, ${OG.glow}, ${OG.canvas} 60%)` }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 34 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontWeight: 700 }}>
          <div style={{ width: 22, height: 22, borderRadius: 11, background: OG.lime }} />
          <span>basquet</span>
        </div>
        {/* Basquet's own baskets don't name a maker, matching the basket page. */}
        {isCurated(basket) ? null : <div style={{ display: "flex", color: OG.ink2 }}>{`Made by ${atHandle(basket.curator.handle) || basket.curator.name}`}</div>}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1 }}>{basket.name}</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 18, fontSize: 56, fontWeight: 700, color: up ? OG.lime : OG.down }}>
          {`${up ? "+" : "-"}${Math.abs(basket.returnPct).toFixed(1)}%`}
          <span style={{ fontSize: 32, fontWeight: 400, color: OG.ink2 }}>{returnPeriod(basket)}</span>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: 12 }}>
          {top.map((a, i) => (
            <div key={a.label} style={{ width: 72, height: 72, borderRadius: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, fontWeight: 700, color: OG.onLime, background: OG.stocks[i % OG.stocks.length] }}>
              {a.label}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", fontSize: 28, color: OG.ink2 }}>{`${basket.allocation.length} stocks · Tokenized stocks on Base`}</div>
      </div>
    </div>
  );
}
