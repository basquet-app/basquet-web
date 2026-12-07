"use client";

import { SettingsRow } from "@/features/settings/SettingsRow";
import { useSignInPrompt } from "./sign-in-modal-context";

export function SignInRow() {
  const signIn = useSignInPrompt();
  return <SettingsRow icon="log-out" title="Sign in" detail="Buy, gift and follow" onClick={() => signIn()} />;
}
