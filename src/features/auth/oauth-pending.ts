// Apple and Google sign-in leave the page and come back, so what the guest wanted is kept in this tab until they return.
const KEY = "basquet:oauth";

type Pending = { next?: string };

export function savePendingOAuth(pending: Pending) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(pending));
  } catch {
    // Private mode: they still sign in, just land back on the page they left from.
  }
}

// Read once: null when no Apple or Google sign-in was started from this tab.
export function takePendingOAuth(): Pending | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return raw ? (JSON.parse(raw) as Pending) : null;
  } catch {
    return null;
  }
}
