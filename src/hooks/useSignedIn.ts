"use client";

import { createContext, useContext } from "react";
import { ApiError } from "@/api/client";
import { PRIVY_SIGNER_ID } from "@/constants/env";

export type Session = { signedIn: boolean; eligible?: boolean; tradingOn?: boolean; wallet?: string | null };

export const SessionContext = createContext<Session>({ signedIn: false });

// Whether the page was rendered for a signed-in person; guests get sign-in prompts instead of actions.
export function useSignedIn() {
  return useContext(SessionContext).signedIn;
}

// Only a known "no" blocks buying and gifting here; the backend checks every order and gift anyway.
export function useBlocked() {
  return useContext(SessionContext).eligible === false;
}

// Real trades need the person's approval first. Only asked when a signer is configured (trades aren't simulated).
export function useTradingOff() {
  const { signedIn, tradingOn, wallet } = useContext(SessionContext);
  return PRIVY_SIGNER_ID && signedIn && !tradingOn ? { wallet: wallet ?? null } : null;
}

export const isNotEligible = (error: unknown) => error instanceof ApiError && error.code === "not_eligible";
