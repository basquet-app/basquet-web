"use client";

import { createContext, useContext } from "react";

export type AuthState = {
  /** False when NEXT_PUBLIC_PRIVY_APP_ID is empty: the app runs read-only and sign-in explains why. */
  configured: boolean;
  ready: boolean;
  authenticated: boolean;
  email: string;
  /** A fresh access token; also refreshes the cookie Server Components read. */
  refreshSession: () => Promise<string | null>;
  /** Signs out of Privy, then goes to sign-in, or to `leaveTo` (another site) with every cache dropped. */
  logout: (leaveTo?: string) => Promise<void>;
  linkX: () => void;
  /** Unlinks X in Privy, then clears the handle (and X's photo) here, so a later sync can't bring it back. */
  unlinkX: () => Promise<void>;
};

export const SIGNED_OUT: AuthState = {
  configured: false,
  ready: true,
  authenticated: false,
  email: "",
  refreshSession: async () => null,
  logout: async () => undefined,
  linkX: () => undefined,
  unlinkX: async () => undefined,
};

export const AuthContext = createContext<AuthState>(SIGNED_OUT);

// Privy's session as the app needs it; the same shape whether or not Privy is set up.
export function useAuth() {
  return useContext(AuthContext);
}
