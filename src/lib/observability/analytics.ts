import posthog from "posthog-js";
import { POSTHOG_HOST, POSTHOG_KEY } from "@/constants/env";

// The same names the mobile app and backend send, so funnels line up across platforms.
export type AnalyticsEvent = "order_filled" | "order_failed" | "gift_sent" | "gift_claimed" | "basket_created" | "basket_copied";

let started = false;

// Browser only; without a key every call below is a no-op.
export function initAnalytics() {
  if (!POSTHOG_KEY || started || typeof window === "undefined") return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    ui_host: "https://us.posthog.com",
    capture_pageview: "history_change",
    person_profiles: "identified_only",
    disable_session_recording: true,
    session_recording: { maskAllInputs: true },
  });
  started = true;
}

export function track(event: AnalyticsEvent, properties?: Record<string, string | number | boolean | null | undefined>) {
  if (started) posthog.capture(event, properties);
}

// Only the Privy user ID; never an email or name.
export function identify(privyUserId: string) {
  if (started) posthog.identify(privyUserId);
}

export function resetAnalytics() {
  if (started) posthog.reset();
}
