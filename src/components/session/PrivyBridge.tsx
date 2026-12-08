"use client";

import { useLinkAccount, usePrivy, useSignMessage, useUnlinkOAuth } from "@privy-io/react-auth";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, type ReactNode } from "react";
import { api, setTokenGetter } from "@/api/browser";
import { setSessionIdentity } from "@/lib/observability/session-identity";
import { forgetX, syncX } from "@/services/client/account";
import { AuthContext, type AuthState } from "@/hooks/useAuth";
import { useEnsureWallet } from "./useEnsureWallet";
import { useOAuthLogin } from "./useOAuthLogin";
import { useSignTrade } from "./useSignTrade";
import { signInEmail, signInMethod } from "./sign-in-method";

// Connects Privy to the app: API calls carry a fresh token, the wallet is synced once it exists, and a linked X account is read by the backend.
export function PrivyBridge({ children }: { children: ReactNode }) {
  const { ready, authenticated, user, getAccessToken, logout } = usePrivy();
  const router = useRouter();
  useEnsureWallet();
  // Set during render, so effects in children already send the token on their first request.
  setTokenGetter(getAccessToken);
  const { linkTwitter } = useLinkAccount({
    onSuccess: ({ linkMethod }) => {
      if (linkMethod !== "twitter") return;
      syncX()
        .catch(() => undefined)
        .finally(() => router.refresh());
    },
  });
  const { unlink: unlinkOAuth } = useUnlinkOAuth();
  const { loginWith, oauthLoading, oauthError } = useOAuthLogin(getAccessToken);
  const { signMessage } = useSignMessage();
  const signTrade = useSignTrade(user);
  const xSubject = user?.twitter?.subject;
  const wallet = user?.wallet?.address;
  const userId = authenticated ? (user?.id ?? null) : null;

  useEffect(() => {
    if (ready) setSessionIdentity(userId);
  }, [ready, userId]);

  useEffect(() => {
    // The backend reads the embedded wallet from Privy itself; a failure here only delays trading.
    if (!authenticated || !wallet) return;
    // Then look for USDC sent straight to the wallet; if some was credited, reload so the balance shows it.
    api("/me/wallet/sync", { method: "POST" })
      .then(() => api<{ credited: string }>("/me/wallet/refresh", { method: "POST" }))
      .then(({ credited }) => (Number(credited) > 0 ? router.refresh() : undefined))
      .catch(() => undefined);
  }, [authenticated, wallet, router]);

  const value = useMemo<AuthState>(
    () => ({
      configured: true,
      ready,
      authenticated,
      email: signInEmail(user),
      method: signInMethod(user),
      loginWith,
      oauthLoading,
      oauthError,
      refreshSession: getAccessToken,
      logout: async (leaveTo?: string) => {
        await logout();
        if (leaveTo) return window.location.replace(leaveTo);
        router.replace("/");
        router.refresh();
      },
      linkX: linkTwitter,
      unlinkX: async () => {
        if (xSubject) await unlinkOAuth({ provider: "twitter", subject: xSubject });
        await forgetX();
        router.refresh();
      },
      signWithdrawal: (message, address) => signMessage({ message }, { address, uiOptions: { showWalletUIs: true } }),
      signTrade,
    }),
    [ready, authenticated, user, loginWith, oauthLoading, oauthError, getAccessToken, logout, linkTwitter, unlinkOAuth, xSubject, router, signTrade, signMessage],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
