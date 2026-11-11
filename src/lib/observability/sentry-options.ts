import type { ErrorEvent, EventHint } from "@sentry/nextjs";
import { ApiError } from "@/api/client";
import { APP_ENV, SENTRY_DSN } from "@/constants/env";

// A 4xx is the backend saying no (signed out, not eligible, not found): expected, so not an error to report.
export const isClientError = (error: unknown) => error instanceof ApiError && error.status >= 400 && error.status < 500;

export function dropClientErrors(event: ErrorEvent, hint: EventHint): ErrorEvent | null {
  return isClientError(hint.originalException) ? null : event;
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
