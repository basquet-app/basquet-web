// An X post composer with the text and link filled in; nothing is posted until the person taps Post.
export function xIntentUrl(text: string, url: string) {
  return `https://x.com/intent/post?${new URLSearchParams({ text, url }).toString()}`;
}

// What a shared basket says: what's in it, never how it will perform.
export function basketShareText(name: string, stockCount: number, action: "own" | "sold" | "look" = "look") {
  if (action === "own") return `I just bought ${name} on Basquet: ${stockCount} stocks in one basket, on Base.`;
  if (action === "sold") return `Just sold some ${name} on Basquet.`;
  return `${name} on Basquet: ${stockCount} stocks in one basket, from $5.`;
}
