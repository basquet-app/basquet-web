// Something a browser could read as another origin: //host, /\host, or not a path at all.
const unsafe = (path: string) => !path.startsWith("/") || path.startsWith("//") || path.includes("\\");

// A same-site path to return to after sign-in, or "/". Checked before and after URL normalising (/.//x becomes //x).
export function safeNextPath(raw: string | null, origin: string) {
  if (!raw || unsafe(raw)) return "/";
  try {
    const url = new URL(raw, origin);
    const path = `${url.pathname}${url.search}${url.hash}`;
    return url.origin === origin && !unsafe(path) ? path : "/";
  } catch {
    return "/";
  }
}

// The page's own ?next=, checked the same way; browser only.
export const nextFromLocation = () => safeNextPath(new URLSearchParams(window.location.search).get("next"), window.location.origin);
