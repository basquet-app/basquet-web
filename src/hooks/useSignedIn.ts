"use client";

import { createContext, useContext } from "react";

export const SignedInContext = createContext(false);

// Whether the page was rendered for a signed-in person; guests get sign-in prompts instead of actions.
export function useSignedIn() {
  return useContext(SignedInContext);
}
