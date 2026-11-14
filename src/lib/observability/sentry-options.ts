import type { ErrorEvent, EventHint } from "@sentry/nextjs";
import { ApiError } from "@/api/client";
import { APP_ENV, SENTRY_DSN } from "@/constants/env";
import { scrubGiftCode } from "@/lib/scrub-gift-code";

// A 4xx is the backend saying no (signed out, not eligible, not found): expected, so not an error to report.
export const isClientError = (error: unknown) => error instanceof ApiError && error.status >= 400 && error.status < 500;

const scrub = (text?: string) => (text ? scrubGiftCode(text) : text);

// Next cancels work still pending when a prerender finishes; React handles it and the page renders, so it isn't a fault.
const PRERENDER_CANCELLED = /^During prerendering, /;
const isPrerenderCancel = (error: unknown) => error instanceof Error && PRERENDER_CANCELLED.test(error.message);

export function dropClientErrors(event: ErrorEvent, hint: EventHint): ErrorEvent | null {
  if (isClientError(hint.originalException) || isPrerenderCancel(hint.originalException)) return null;
  if (event.request?.url) event.request.url = scrub(event.request.url);
  if (event.transaction) event.transaction = scrub(event.transaction);
  return event;
}

// Shared by browser, server and edge: off without a DSN, no personal data, 4xx left out.
export const SENTRY_OPTIONS = {
  dsn: SENTRY_DSN || undefined,
  enabled: Boolean(SENTRY_DSN),
  environment: APP_ENV,
  sendDefaultPii: false,
  tracesSampleRate: 0.1,
  beforeSend: dropClientErrors,
};
