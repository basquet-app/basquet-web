"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/data-display/EmptyState";
import { SystemPage } from "@/components/layout/SystemPage";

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
        description="Your money is safe. The problem is on our side. Try again in a moment."
        actions={
          <Button icon="repeat" onClick={retry}>
            Try again
          </Button>
        }
      />
    </SystemPage>
  );
}
