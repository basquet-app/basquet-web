import * as Sentry from "@sentry/nextjs";
import { ApiError } from "@/api/client";

// 4xx answers are expected (not found, not eligible, sign in); crashes, dropped connections and server errors are worth an alert.
export function report(error: unknown, context?: Record<string, string>) {
  if (error instanceof ApiError && error.status < 500) return;
  Sentry.captureException(error, context ? { tags: context } : undefined);
}
