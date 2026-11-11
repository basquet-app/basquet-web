"use client";

import { useAuth } from "@/hooks/useAuth";
import { SettingsRow } from "./SettingsRow";

export function SignOutRow() {
  const { logout } = useAuth();
  return <SettingsRow icon="log-out" title="Sign out" onClick={() => logout()} danger />;
}
