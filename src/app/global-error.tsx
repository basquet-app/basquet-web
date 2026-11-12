"use client";

import * as Sentry from "@sentry/nextjs";
import { Inter } from "next/font/google";
import { useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { SystemPage } from "@/components/layout/SystemPage";
import { EmptyState } from "@/components/data-display/EmptyState";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

type GlobalErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);
  const digest = error instanceof Error && "digest" in error ? String(error.digest) : undefined;
  return (
    <html lang="en" data-theme="dark" className={inter.variable}>
      <body>
        <title>Something broke · Basquet</title>
        <SystemPage>
          <EmptyState
            size="page"
            kind="err"
            icon="alert"
            kicker="Error 500"
            title="Something broke on our side"
            description="Your money and baskets are safe on Base. We’ve been alerted and are fixing it now."
            actions={<Button size="lg" icon="repeat" onClick={retry}>Try again</Button>}
          >
            {digest ? <p className="mt-6 text-small text-ink-3">Ref: {digest} · share this if you contact support</p> : null}
          </EmptyState>
        </SystemPage>
      </body>
    </html>
  );
}
