"use client";

import { useLoginWithOAuth } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { savePendingOAuth, takePendingOAuth } from "@/features/auth/oauth-pending";
import { safeNextPath } from "@/lib/safe-next";
import { track } from "@/lib/observability/analytics";

export type OAuthProvider = "apple" | "google";

const FAILED = "That sign-in didn’t finish. Try again, or use your email.";

// Mounted once (in PrivyBridge): Privy finishes an Apple or Google return wherever this hook is mounted, and a second copy
// would try to finish it twice. The return can land on any page, since the sign-in modal opens anywhere.
export function useOAuthLogin(refreshSession: () => Promise<string | null>) {
  const router = useRouter();
  const [error, setError] = useState<string>();
  const { initOAuth, loading } = useLoginWithOAuth({
    onComplete: ({ loginMethod, wasAlreadyAuthenticated }) => {
      // These callbacks hear every login (email codes too), so only an Apple or Google return is handled here.
      if (wasAlreadyAuthenticated || (loginMethod !== "apple" && loginMethod !== "google")) return;
      const pending = takePendingOAuth();
      track("signed_in", { method: loginMethod });
      if (!pending?.next) return;
      const next = safeNextPath(pending.next, window.location.origin);
      refreshSession().finally(() => {
        router.replace(next);
        router.refresh();
      });
    },
    onError: () => {
      if (takePendingOAuth()) setError(FAILED);
    },
  });

  const loginWith = useCallback(
    async (provider: OAuthProvider, next?: string) => {
      setError(undefined);
      savePendingOAuth({ next });
      try {
        await initOAuth({ provider });
      } catch {
        takePendingOAuth();
        setError(FAILED);
      }
    },
    [initOAuth],
  );

  return { loginWith, oauthLoading: loading, oauthError: error };
}
