"use client";

import { createContext, useContext } from "react";
import type { OrderDto } from "@/api/types";

export type SignInMethod = "email" | "google" | "apple";
type OAuthProvider = Exclude<SignInMethod, "email">;

export type AuthState = {
  /** False when NEXT_PUBLIC_PRIVY_APP_ID is empty: the app runs read-only and sign-in explains why. */
  configured: boolean;
  ready: boolean;
  authenticated: boolean;
  /** The sign-in email: the email-code address, else Google's or Apple's (which may be an Apple relay address). */
  email: string;
  method: SignInMethod;
  /** Leaves for Apple or Google and comes back signed in; `next` is where to land when it isn't this page. */
  loginWith: (provider: OAuthProvider, next?: string) => Promise<void>;
  oauthLoading: boolean;
  oauthError?: string;
  /** A fresh access token; also refreshes the cookie Server Components read. */
  refreshSession: () => Promise<string | null>;
  /** Signs out of Privy, then goes Home, or to `leaveTo` (another site) with every cache dropped. */
  logout: (leaveTo?: string) => Promise<void>;
  linkX: () => void;
  /** Unlinks X in Privy, then clears the handle (and X's photo) here, so a later sync can't bring it back. */
  unlinkX: () => Promise<void>;
  /** Signs the trade this order is waiting on with the person's own wallet key; throws when it isn't theirs or a trade. */
  signWithdrawal: import("@/lib/withdrawal-approval").SignWithdrawal;
  signTrade: (order: OrderDto, intent?: import("@/lib/trade-batch").TradeIntent) => Promise<void>;
};

export const SIGNED_OUT: AuthState = {
  configured: false,
  ready: true,
  authenticated: false,
  email: "",
  method: "email",
  loginWith: async () => undefined,
  oauthLoading: false,
  refreshSession: async () => null,
  logout: async () => undefined,
  linkX: () => undefined,
  unlinkX: async () => undefined,
  signWithdrawal: async () => { throw new Error("Sign in to withdraw."); },
  signTrade: async () => undefined,
};

export const AuthContext = createContext<AuthState>(SIGNED_OUT);

// Privy's session as the app needs it; the same shape whether or not Privy is set up.
export function useAuth() {
  return useContext(AuthContext);
}
