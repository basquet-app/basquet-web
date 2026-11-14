"use client";

import { useState } from "react";
import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useSignedIn } from "@/hooks/useSignedIn";

// Build a basket's open state. Guests are asked to sign in first instead of filling in three steps that can't be saved.
export function useBuilder() {
  const [open, setOpen] = useState(false);
  const signedIn = useSignedIn();
  const signIn = useSignInPrompt();
  return { open, start: () => (signedIn ? setOpen(true) : signIn()), close: () => setOpen(false) };
}
