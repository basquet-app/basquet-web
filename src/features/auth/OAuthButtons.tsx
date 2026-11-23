"use client";

import { AppleMark } from "@/components/brand/AppleMark";
import { GoogleMark } from "@/components/brand/GoogleMark";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/hooks/useAuth";

type OAuthButtonsProps = { next?: string; disabled?: boolean };

// Apple and Google above the email field; Privy makes the same account and wallet as an email code does.
export function OAuthButtons({ next, disabled }: OAuthButtonsProps) {
  const { loginWith, oauthLoading, oauthError } = useAuth();
  return (
    <div className="flex flex-col gap-3">
      <Button variant="secondary" size="lg" block leading={<AppleMark />} disabled={disabled || oauthLoading} onClick={() => loginWith("apple", next)}>
        Continue with Apple
      </Button>
      <Button variant="tertiary" size="lg" block leading={<GoogleMark />} disabled={disabled || oauthLoading} onClick={() => loginWith("google", next)}>
        Continue with Google
      </Button>
      {oauthError ? <p role="alert" className="text-caption text-down">{oauthError}</p> : null}
      <div className="flex items-center gap-3 text-caption text-ink-3" aria-hidden>
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}
