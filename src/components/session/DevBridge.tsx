"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { setTokenGetter } from "@/api/browser";
import { PRIVY_SESSION_COOKIE, PRIVY_TOKEN_COOKIE } from "@/constants/env";
import { AuthContext, SIGNED_OUT, type AuthState } from "@/hooks/useAuth";

const setCookie = (name: string, value: string) => (document.cookie = `${name}=${value}; path=/; max-age=${value ? 86400 : 0}; samesite=lax`);

// Local only: stands in for Privy as a seeded demo person; the backend accepts "dev:seed:<handle>" only with ENABLE_DEV_AUTH.
export function DevBridge({ handle, children }: { handle: string; children: ReactNode }) {
  const router = useRouter();
  const [signedIn, setSignedIn] = useState(true);
  const token = `dev:seed:${handle}`;
  setTokenGetter(async () => (signedIn ? token : null));

  const value = useMemo<AuthState>(() => {
    const signIn = async () => {
      setCookie(PRIVY_TOKEN_COOKIE, token);
      setCookie(PRIVY_SESSION_COOKIE, "dev");
      setSignedIn(true);
      router.refresh();
    };
    return {
      ...SIGNED_OUT,
      configured: true,
      authenticated: signedIn,
      email: `${handle}@demo.local`,
      loginWith: signIn,
      refreshSession: async () => {
        if (!signedIn) return null;
        setCookie(PRIVY_TOKEN_COOKIE, token);
        setCookie(PRIVY_SESSION_COOKIE, "dev");
        return token;
      },
      logout: async () => {
        setCookie(PRIVY_TOKEN_COOKIE, "");
        setCookie(PRIVY_SESSION_COOKIE, "");
        setSignedIn(false);
        router.replace("/");
        router.refresh();
      },
    };
  }, [handle, signedIn, token, router]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
