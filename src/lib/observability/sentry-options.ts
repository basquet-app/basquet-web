import type { Breadcrumb, ErrorEvent, Event, EventHint } from "@sentry/nextjs";
import { ApiError } from "@/api/client";
import { APP_ENV, SENTRY_DSN } from "@/constants/env";
import { scrubDeep } from "@/lib/scrub";

// A 4xx is the backend saying no (signed out, not eligible, not found): expected, so not an error to report.
export const isClientError = (error: unknown) => error instanceof ApiError && error.status >= 400 && error.status < 500;

// Next cancels work still pending when a prerender finishes; React handles it and the page renders, so it isn't a fault.
const PRERENDER_CANCELLED = /^During prerendering, /;
const isPrerenderCancel = (error: unknown) => error instanceof Error && PRERENDER_CANCELLED.test(error.message);

export function dropClientErrors(event: ErrorEvent, hint: EventHint): ErrorEvent | null {
  if (isClientError(hint.originalException) || isPrerenderCancel(hint.originalException)) return null;
  return scrubDeep(event);
}

// Shared by browser, server and edge: off without a DSN, no personal data, 4xx left out.
export const SENTRY_OPTIONS = {
  dsn: SENTRY_DSN || undefined,
  enabled: Boolean(SENTRY_DSN),
  environment: APP_ENV,
  sendDefaultPii: false,
  tracesSampleRate: 0.1,
  beforeSend: dropClientErrors,
  // Gift codes, emails and addresses out of every URL, message, breadcrumb and span before anything is sent.
  beforeSendTransaction: <T extends Event>(event: T) => scrubDeep(event),
  beforeBreadcrumb: (breadcrumb: Breadcrumb) => scrubDeep(breadcrumb),
};
