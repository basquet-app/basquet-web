import posthog from "posthog-js";
import { POSTHOG_HOST, POSTHOG_KEY } from "@/constants/env";

// The same names the mobile app and backend send, so funnels line up across platforms.
export type AnalyticsEvent =
  | "signed_in"
  | "handle_chosen"
  | "deposit_started"
  | "withdrawal_started"
  | "withdrawal_sent"
  | "withdrawal_failed"
  | "deposit_completed"
  | "deposit_failed"
  | "trading_on_started"
  | "trading_on_succeeded"
  | "trading_on_failed"
  | "order_started"
  | "order_submitted"
  | "order_filled"
  | "order_failed"
  | "recurring_started"
  | "gift_sent"
  | "gift_claimed"
  | "gift_declined"
  | "basket_created"
  | "basket_copied";

// A gift link is a secret anyone can claim with, so its code never leaves in a page view.
export const scrubGiftCode = (text: string) => text.replace(/\/gift\/[^/?#]+/g, "/gift/[code]");

let started = false;

// Browser only; without a key every call below is a no-op.
export function initAnalytics() {
  if (!POSTHOG_KEY || started || typeof window === "undefined") return;
  posthog.init(POSTHOG_KEY, {
    api_host: POSTHOG_HOST,
    ui_host: "https://us.posthog.com",
    capture_pageview: "history_change",
    // Named events only: autocapture would send clicked text (handles, amounts).
    autocapture: false,
    before_send: (event) => {
      if (!event) return event;
      for (const key of ["$current_url", "$pathname", "$referrer", "$prev_pageview_pathname"]) {
        const value = event.properties[key];
        if (typeof value === "string") event.properties[key] = scrubGiftCode(value);
      }
      return event;
    },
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
