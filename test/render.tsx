import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { NotificationsProvider } from "@/components/notifications/NotificationsProvider";
import { ME } from "@/data/people";
import { CurrentUserContext } from "@/hooks/useCurrentUser";
import type { Person } from "@/types/person";

// Renders inside the signed-in user and notifications, as the app shell does.
export function renderAs(ui: ReactElement, me: Person = ME) {
  return render(
    <CurrentUserContext.Provider value={me}>
      <NotificationsProvider initial={[]}>{ui}</NotificationsProvider>
    </CurrentUserContext.Provider>,
  );
}
