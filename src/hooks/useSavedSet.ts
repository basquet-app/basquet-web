"use client";

import { useSignInPrompt } from "@/features/auth/sign-in-modal-context";
import { useCallback, useState } from "react";
import { api } from "@/api/browser";
import { useToast } from "@/components/toasts/useToast";

// toggle returns true when added, false when removed, null when nothing changed (a guest is asked to sign in instead).
// forget drops an id here only, after the server already removed it (blocking someone unfollows them).
export type SavedSet = { items: string[]; toggle: (id: string) => boolean | null; forget: (id: string) => void };

// A set of ids (follows, bookmarks) that changes straight away, then tells the server (PUT to add, DELETE to remove) and rolls back if it says no.
export function useSavedSet(initial: string[], pathFor: (id: string) => string, signedIn: boolean, failure: string): SavedSet {
  const [items, setItems] = useState(initial);
  const toast = useToast();
  const signIn = useSignInPrompt();

  const toggle = useCallback(
    (id: string) => {
      if (!signedIn) {
        signIn();
        return null;
      }
      const before = items;
      const adding = !before.includes(id);
      setItems(adding ? [id, ...before] : before.filter((x) => x !== id));
      api(pathFor(id), { method: adding ? "PUT" : "DELETE" }).catch(() => {
        setItems(before);
        toast({ kind: "err", title: failure, description: "Check your connection and try again." });
      });
      return adding;
    },
    [items, signedIn, pathFor, failure, toast, signIn],
  );
  const forget = useCallback((id: string) => setItems((now) => now.filter((x) => x !== id)), []);
  return { items, toggle, forget };
}
