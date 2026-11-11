import { AVATAR_PHOTOS, STOCK_LOGO_HOST } from "@/data/media";

const TICKER = /^[A-Z][A-Z.]{0,5}$/;

export function avatarFor(name: string): string | undefined {
  return AVATAR_PHOTOS[name];
}

// Real tickers get a logo; labels like "Other" keep their colour dot.
export function logoFor(ticker: string): string | undefined {
  return TICKER.test(ticker) ? `${STOCK_LOGO_HOST}/${ticker}?format=svg` : undefined;
}
