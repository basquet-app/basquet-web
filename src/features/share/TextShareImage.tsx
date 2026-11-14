import { OG } from "@/constants/og-theme";

type TextShareImageProps = { kicker: string; title: string; detail: string };

// A plain share card (logo, a kicker, a big line and a detail) for links without a basket card of their own.
// next/og only understands inline styles, so this file uses them, like BasketShareImage.
export function TextShareImage({ kicker, title, detail }: TextShareImageProps) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: OG.ink, background: `radial-gradient(circle at 85% 10%, ${OG.glow2}, ${OG.canvas} 60%)` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 34, fontWeight: 700 }}>
        <div style={{ width: 22, height: 22, borderRadius: 11, background: OG.lime }} />
        <span>basquet</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", fontSize: 32, color: OG.lime }}>{kicker}</div>
        <div style={{ display: "flex", fontSize: 88, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>{title}</div>
      </div>
      <div style={{ display: "flex", fontSize: 32, color: OG.ink2 }}>{detail}</div>
    </div>
  );
}
