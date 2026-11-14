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

// A sent gift's "to" is "@handle", an email address, or "a link".
export const isEmailRecipient = (to: string) => /^[^@\s]+@/.test(to);

// A gift post: to a named person it's a shout-out (only they can claim); an open link is first come, first served.
export function giftShareText(to: string, amount: string, basketName: string) {
  // The address stays out of anything shared.
  if (isEmailRecipient(to)) return `I just gifted ${amount} of ${basketName} on Basquet. Claim it here:`;
  if (to.startsWith("@")) return `I just gifted ${to} ${amount} of ${basketName} on Basquet. Claim it here:`;
  return `Giving away ${amount} of ${basketName} on Basquet. First to claim it gets it:`;
}
