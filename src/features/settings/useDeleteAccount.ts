"use client";

import { useState } from "react";
import { errorMessage } from "@/api/client";
import { DELETE_UNAVAILABLE, DELETE_WORD } from "@/constants/account-deletion";
import { LANDING_URL } from "@/constants/env";
import { useAuth } from "@/hooks/useAuth";
import { deleteAccount } from "@/services/client/delete-account";

// Type DELETE, confirm; on success sign out of Privy, forget everything stored here and leave for the landing site.
export function useDeleteAccount() {
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [blockers, setBlockers] = useState<string[]>([]);
  const [error, setError] = useState<string>();
  const { logout } = useAuth();

  async function confirm() {
    setDeleting(true);
    setBlockers([]);
    setError(undefined);
    try {
      const result = await deleteAccount();
      if (result.kind === "not_empty") return setBlockers(result.reasons);
      if (result.kind === "unavailable") return setError(DELETE_UNAVAILABLE);
      try {
        window.localStorage.clear();
        window.sessionStorage.clear();
      } catch {
        // Storage can be blocked (private mode); then there's nothing stored to clear.
      }
      await logout(LANDING_URL);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setDeleting(false);
    }
  }

  function reset() {
    setTyped("");
    setBlockers([]);
    setError(undefined);
  }

  return { typed, setTyped, ready: typed.trim() === DELETE_WORD, deleting, blockers, error, confirm, reset };
}
