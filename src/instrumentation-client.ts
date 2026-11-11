import * as Sentry from "@sentry/nextjs";
import { initAnalytics } from "@/lib/observability/analytics";
import { SENTRY_OPTIONS } from "@/lib/observability/sentry-options";

Sentry.init(SENTRY_OPTIONS);
initAnalytics();

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
