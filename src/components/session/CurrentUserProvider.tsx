"use client";

import type { ReactNode } from "react";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import { SessionContext, type Session } from "@/hooks/useSignedIn";
import type { Person } from "@/types/person";

export function CurrentUserProvider({ me, session, children }: { me: Person; session: Session; children: ReactNode }) {
  return (
    <CurrentUserContext.Provider value={me}>
      <SessionContext.Provider value={session}>{children}</SessionContext.Provider>
    </CurrentUserContext.Provider>
  );
}
