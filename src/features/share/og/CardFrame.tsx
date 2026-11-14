import type { ReactNode } from "react";
import { OG } from "@/constants/og-theme";
import { Ball } from "./Ball";
import { BACKDROP } from "./glass";

export const W = 1200;
export const H = 630;
export const PAD = 72;

// Every share card's canvas: the smoky backdrop, Inter, the page size; each card lays out its own content inside.
export function CardFrame({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <div style={{ width: W, height: H, display: "flex", flexDirection: "column", alignItems: center ? "center" : "stretch", justifyContent: "space-between", padding: PAD, color: OG.ink, fontFamily: "Inter", ...BACKDROP }}>
      {children}
    </div>
  );
}

// A basket's first few logos, overlapping.
export function Logos({ tickers, logos, size, max = 3 }: { tickers: string[]; logos: (string | undefined)[]; size: number; max?: number }) {
  return (
    <div style={{ display: "flex" }}>
      {tickers.slice(0, max).map((t, i) => (
        <div key={t} style={{ display: "flex", marginLeft: i ? -size * 0.28 : 0 }}>
          <Ball label={t} logo={logos[i]} size={size} i={i} />
        </div>
      ))}
    </div>
  );
}

// The return in the card's one accent: lime when up, coral when down.
export const toneColor = (pct: number) => (pct < 0 ? OG.down : OG.lime);
