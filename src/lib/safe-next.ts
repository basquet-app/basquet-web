// A same-site path to return to after sign-in, or "/". Rejects anything a browser could read as another origin (//x, /\x).
export function safeNextPath(raw: string | null, origin: string) {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\")) return "/";
  try {
    const url = new URL(raw, origin);
    return url.origin === origin ? `${url.pathname}${url.search}${url.hash}` : "/";
  } catch {
    return "/";
  }
}
