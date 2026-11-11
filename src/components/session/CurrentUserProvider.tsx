"use client";

import type { ReactNode } from "react";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import { SignedInContext } from "@/hooks/useSignedIn";
import type { Person } from "@/types/person";

export function CurrentUserProvider({ me, signedIn, children }: { me: Person; signedIn: boolean; children: ReactNode }) {
  return (
    <CurrentUserContext.Provider value={me}>
      <SignedInContext.Provider value={signedIn}>{children}</SignedInContext.Provider>
    </CurrentUserContext.Provider>
  );
}
