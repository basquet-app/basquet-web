import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { NotificationsProvider } from "@/components/notifications/NotificationsProvider";
import { SavedProvider } from "@/components/session/SavedProvider";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import { SessionContext } from "@/hooks/useSignedIn";
import type { Person } from "@/types/person";
import { LEO, ME } from "./fixtures";

// Renders inside the signed-in user, their follows and notifications, as the app shell does.
export function renderAs(ui: ReactElement, me: Person = ME, following: string[] = [LEO.handle]) {
  return render(
    <CurrentUserContext.Provider value={me}>
      <SessionContext.Provider value={{ signedIn: true, eligible: true }}>
        <SavedProvider following={following} bookmarks={[]} signedIn>
          <NotificationsProvider initial={[]}>{ui}</NotificationsProvider>
        </SavedProvider>
      </SessionContext.Provider>
    </CurrentUserContext.Provider>,
  );
}
