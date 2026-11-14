import { OG } from "@/constants/og-theme";
import { CardFrame, Logos } from "./CardFrame";
import { OgLogo } from "./OgLogo";

type GiftCardProps = { from?: string; amount: string; basketName: string; tickers: string[]; logos: (string | undefined)[] };

// A gift's card, centered like a note: who it's from, the amount, the basket, and how to get it.
export function GiftCard({ from, amount, basketName, tickers, logos }: GiftCardProps) {
  return (
    <CardFrame center>
      <OgLogo size={30} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ display: "flex", fontSize: 32, fontWeight: 600, color: OG.ink2 }}>{from ? `A gift from @${from}` : "A gift for you"}</div>
        <div style={{ display: "flex", fontSize: 220, fontWeight: 700, letterSpacing: -10, lineHeight: 1, color: OG.lime, marginTop: 8 }}>{amount}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12 }}>
          <span style={{ fontSize: 40, fontWeight: 600, color: OG.ink2 }}>of</span>
          <Logos tickers={tickers} logos={logos} size={48} />
          <span style={{ fontSize: 40, fontWeight: 700, letterSpacing: -1 }}>{basketName}</span>
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 26, fontWeight: 600, color: OG.ink2 }}>Real stocks, bought for you when you claim it</div>
    </CardFrame>
  );
}
