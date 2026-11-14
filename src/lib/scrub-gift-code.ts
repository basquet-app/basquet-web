// A gift link is a secret anyone can claim with, so its code is cut from any address before it leaves for analytics or
// error reports: as a path (/gift/CODE) and URL-encoded inside another link (?next=%2Fgift%2FCODE, the sign-in return).
export const scrubGiftCode = (text: string) => text.replace(/\/gift\/[^/?#]+/g, "/gift/[code]").replace(/%2Fgift%2F[^&#%]+/gi, "%2Fgift%2F[code]");
