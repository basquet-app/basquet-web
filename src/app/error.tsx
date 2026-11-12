"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/data-display/EmptyState";
import { SystemPage } from "@/components/layout/SystemPage";
import { STATUS_HOST } from "@/constants/copy";

type AppErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function AppError({ error, retry }: AppErrorProps) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);
  return (
    // At the root, so it covers the app shell too: a full system page like 404, outside the app's sidebar and container.
    <SystemPage>
      <EmptyState
        size="page"
        kind="err"
        icon="alert"
        kicker="Error"
        title="We couldn’t load this page"
        description="Your money is safe. This is on our side, and we’re on it."
        actions={
          <>
            <a
              href={`https://${STATUS_HOST}`}
              className="inline-flex h-12 items-center rounded-full bg-glass-2 px-5 font-semibold shadow-hairline transition-colors hover:bg-glass-3 focus-ring"
            >
              Check status
            </a>
            <Button icon="repeat" onClick={retry}>
              Try again
            </Button>
          </>
        }
      />
    </SystemPage>
  );
}
