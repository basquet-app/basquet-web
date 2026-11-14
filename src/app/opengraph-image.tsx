import { ImageResponse } from "next/og";
import { OG_SIZE } from "@/constants/og-theme";
import { TextShareImage } from "@/features/share/TextShareImage";

export const alt = "Basquet: baskets of tokenized stocks on Base";
export const size = OG_SIZE;
export const contentType = "image/png";

// The card any Basquet link unfurls as when its page has no card of its own (home, profiles, portfolio).
export default function Image() {
  return new ImageResponse(<TextShareImage kicker="Tokenized stocks on Base" title="A group of stocks in one tap" detail="Baskets from $5 · no network fees · app.basquet.trade" />, size);
}
