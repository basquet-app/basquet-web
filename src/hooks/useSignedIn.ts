"use client";

import { createContext, useContext } from "react";
import { ApiError } from "@/api/client";

export type Session = { signedIn: boolean; eligible?: boolean };

export const SessionContext = createContext<Session>({ signedIn: false });

// Whether the page was rendered for a signed-in person; guests get sign-in prompts instead of actions.
export function useSignedIn() {
  return useContext(SessionContext).signedIn;
}

// Only a known "no" blocks buying and gifting here; the backend checks every order and gift anyway.
export function useBlocked() {
  return useContext(SessionContext).eligible === false;
}

export const isNotEligible = (error: unknown) => error instanceof ApiError && error.code === "not_eligible";
