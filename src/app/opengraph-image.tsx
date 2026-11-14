import { ImageResponse } from "next/og";
import { OG_SIZE } from "@/constants/og-theme";
import { HeroCard } from "@/features/share/og/HeroCard";
import { interFonts, stockLogos } from "@/lib/og-assets";

export const alt = "Basquet: baskets of tokenized stocks on Base";
export const size = OG_SIZE;
export const contentType = "image/png";

// Well-known tickers, so the card reads at a glance as "stocks".
const TICKERS = ["NVDA", "AAPL", "TSLA", "MSFT"];

// The card any Basquet link unfurls as when its page has no card of its own (home, portfolio, settings), and the landing page's.
export default async function Image() {
  const [logos, fonts] = await Promise.all([stockLogos(TICKERS), interFonts([600, 700])]);
  return new ImageResponse(
    <HeroCard
      basket={{ name: "Many stocks, one tap", tickers: TICKERS, logos }}
      hero={{ value: "From $5", tone: "lime", label: "Baskets of tokenized stocks on Base" }}
      cta="Buy a basket"
    />,
    { ...size, fonts },
  );
}
