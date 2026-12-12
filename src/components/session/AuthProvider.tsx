"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import type { ReactNode } from "react";
import { base } from "viem/chains";
import { DEV_ACCOUNT, PRIVY_APP_ID, PRIVY_CLIENT_ID } from "@/constants/env";
import { AuthContext, SIGNED_OUT } from "@/hooks/useAuth";
import { DevBridge } from "./DevBridge";
import { PrivyBridge } from "./PrivyBridge";

// Email, Apple or Google sign-in with an Ethereum embedded wallet on Base, made for anyone who doesn't have one.
export function AuthProvider({ children }: { children: ReactNode }) {
  if (!PRIVY_APP_ID) return <AuthContext.Provider value={SIGNED_OUT}>{children}</AuthContext.Provider>;
  return (
    <PrivyProvider
      appId={PRIVY_APP_ID}
      clientId={PRIVY_CLIENT_ID || undefined}
      config={{
        loginMethods: ["email", "apple", "google"],
        appearance: { theme: "dark", accentColor: "#d4f36b" },
        embeddedWallets: { ethereum: { createOnLogin: "users-without-wallets" } },
        defaultChain: base,
        supportedChains: [base],
      }}
    >
      {DEV_ACCOUNT ? <DevBridge handle={DEV_ACCOUNT}>{children}</DevBridge> : <PrivyBridge>{children}</PrivyBridge>}
    </PrivyProvider>
  );
}
