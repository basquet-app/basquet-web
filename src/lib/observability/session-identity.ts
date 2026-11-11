import * as Sentry from "@sentry/nextjs";
import { identify, resetAnalytics } from "./analytics";

// Tie errors and events to the Privy user ID on sign-in, and forget it on sign-out.
export function setSessionIdentity(privyUserId: string | null) {
  if (privyUserId) {
    Sentry.setUser({ id: privyUserId });
    identify(privyUserId);
  } else {
    Sentry.setUser(null);
    resetAnalytics();
  }
}
