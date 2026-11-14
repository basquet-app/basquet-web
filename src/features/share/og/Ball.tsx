import { OG } from "@/constants/og-theme";
import { BALL_RING } from "./glass";

// A stock logo (or a person's photo) as a ringed ball; a lettered ball when there's no image.
export function Ball({ label, logo, size, i }: { label: string; logo?: string; size: number; i: number }) {
  const box = { width: size, height: size, borderRadius: size / 2, flexShrink: 0, ...BALL_RING };
  // eslint-disable-next-line @next/next/no-img-element -- next/og renders plain img only
  if (logo) return <img src={logo} width={size} height={size} style={{ ...box, background: OG.ink }} alt="" />;
  return <div style={{ ...box, display: "flex", alignItems: "center", justifyContent: "center", background: OG.stocks[i % OG.stocks.length], color: OG.onLime, fontSize: size / 2.4, fontWeight: 700 }}>{label.charAt(0)}</div>;
}
