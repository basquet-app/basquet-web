"use client";

import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/data-display/EmptyState";
import { Panel } from "@/components/data-display/Panel";
import { STATUS_HOST } from "@/constants/copy";

type AppErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function AppError({ retry }: AppErrorProps) {
  return (
    <div className="pt-6">
      <Panel className="flex min-h-stage items-center justify-center">
        <EmptyState
          kind="err"
          icon="alert"
          kicker="Error 503"
          title="We couldn’t load this page"
          description="Your money is safe. This is on our side, and we’re on it."
          actions={
            <>
              <a href={`https://${STATUS_HOST}`} className="inline-flex h-12 items-center rounded-full bg-glass-2 px-5 font-semibold shadow-hairline transition-colors hover:bg-glass-3 focus-ring">
                Check status
              </a>
              <Button icon="repeat" onClick={retry}>
                Try again
              </Button>
            </>
          }
        />
      </Panel>
    </div>
  );
}
