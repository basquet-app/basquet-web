# Browser notifications on the web app

## Goal
People using app.basquet.trade get real browser notifications for the same events their phone gets: a buy filled, a gift claimed, a recurring buy, a big move or going off target. This works when the tab is in the background and when it's closed (desktop browsers), and it follows the same notification switches as the app.

## Context
- **Phones:** pushes go through Expo.
  - `src/modules/push/expo.ts`, `send-pushes.ts` and `push-queue.ts`.
  - Tokens live in `devices (token, user_id, platform ios|android)`, registered by `POST /me/devices`. Only Expo tokens are accepted.
  - Which notices are pushed follows `users.push_prefs` (`pushKindOf` in `notifications/push-prefs.ts`), plus `alerts` for price moves.
- **Web today:** the Notifications page and the unread count. Nothing reaches you outside the tab.
- **How browser notifications work:** the standard Web Push API.
  - A service worker plus a push subscription (endpoint and keys), signed with VAPID keys.
  - The `web-push` npm package sends them from Node, at no cost and with no third-party account.
- **Browser support:**
  - Chrome, Edge, Firefox and Safari on Mac support it.
  - **iPhone Safari only supports it for a site added to the Home Screen**, which needs a web app manifest. iPhone users have the native app anyway.

## Scope
- **In:**
  - Web push subscriptions.
  - Sending the same notices to them.
  - A "Browser notifications" switch on web.
  - The service worker showing and opening notifications.
- **Out:** live in-page toasts (a possible follow-up), iPhone Home Screen install prompts, and notification sounds or actions.

## Approach
**Backend (basquet-backend)**
1. **Migration:** a table `web_push_subscriptions`:
   - `endpoint` text primary key
   - `user_id` uuid, referencing users
   - `p256dh` and `auth` text
   - `created_at` and `updated_at`
   - an index on `user_id`
2. **Config:** `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` (`mailto:` the support address). I'll generate the pair once and set it on Railway's api, worker and worker-trades. When it's empty, web push is off and the routes answer 503.
3. **Routes** in `src/modules/push/web-push.routes.ts`:
   - `GET /web-push/key`: public, returns `{ publicKey }` or `{ publicKey: null }`.
   - `POST /me/web-push` `{ endpoint, keys: { p256dh, auth } }`: an upsert on the endpoint (same rule as devices: the latest account wins).
   - `DELETE /me/web-push` `{ endpoint }`.
   - The endpoint must be an https URL; the body is strict and size-limited.
4. **Sending:** `src/modules/push/web-push.ts` wraps `web-push` behind a `SendWebPush` interface, so tests never touch the network.
   - `sendPushes` also loads the user's web subscriptions and sends `{ title, body, href }` to each.
   - The same filter applies (`pushKindOf` and the person's switches), because it runs on the same notification ids.
   - A 404 or 410 from the push service deletes that subscription.
   - Failures are counted per subscription and never block the Expo sends.

**Web (basquet-web)**
5. **`public/sw.js`:**
   - On `push`, it shows `showNotification(title, { body, icon, data: { href } })`.
   - On `notificationclick`, it focuses an open Basquet tab and navigates it to `href`, or opens a new one.
   - Nothing else: no caching or offline features.
6. **`src/services/client/web-push.ts`:**
   - Register the service worker.
   - Fetch the key.
   - `subscribe()`: ask permission, call `pushManager.subscribe({ userVisibleOnly: true, applicationServerKey })`, then `POST /me/web-push`.
   - `unsubscribe()`.
   - `status()`: unsupported, blocked, on or off.
7. **Settings → Push notifications:** a "Browser notifications" switch on top, showing the current state:
   - **Blocked:** "Turn them on in your browser's site settings".
   - **Unsupported:** "This browser can't show notifications".
   - The existing kind switches stay and apply to both phone and browser.
8. **First prompt:** after the first filled buy on web, a one-time quiet "Get notified when orders fill?" card with Turn on. Never an automatic permission popup on page load.
9. **Sign out** unsubscribes this browser.

## Data and API changes
- New table and migration.
- Three routes.
- Three environment variables.
- New dependency: `web-push` (backend).
- The backend deploys before the web.

## Edge cases and failure modes
- **Permission denied:** the switch shows "blocked" with how to fix it; we never ask again ourselves.
- **Expired subscription:** a 404 or 410 deletes it. The browser re-subscribes the next time someone turns the switch on.
- **Shared computer, different account:** the endpoint upsert moves it to the new account, and signing out removes it.
- **Several browsers:** each has its own subscription, and all get the notice.
- **VAPID keys missing:** routes return 503, the switch is hidden, and nothing breaks.
- **Duplicates:** one push per notification per subscription, sent by the same job pg-boss already runs once.

## Invariants
- A subscription only ever receives the notices of the user who registered it most recently.
- Pushes carry only the notice's title, body and in-app link: no amounts beyond what the notice already shows, and no tokens.

## Acceptance criteria
- [ ] On desktop Chrome, turning the switch on asks permission once and saves a subscription.
- [ ] A filled buy shows a browser notification, even with the tab in the background. Clicking it opens the right page.
- [ ] Turning off "Recurring buys" stops those on both the phone and the browser.
- [ ] Signing out stops notifications in that browser.
- [ ] Without VAPID keys, nothing breaks and the switch is hidden.

## Test plan
- Backend tests:
  - Routes: validation, the upsert moving to a new account, deletion.
  - `sendPushes` with a fake web sender, checking it respects the switches.
  - 410 cleanup.
- Web tests: the switch states, and subscribe or unsubscribe calls with a mocked `PushManager`.
- By hand:
  - Chrome on Mac with a real $5 buy (you place it).
  - Safari on Mac.
  - Clicking a notification.

## Rollout
1. Generate the VAPID keys and set them on Railway (api and both workers).
2. Deploy the backend (the migration runs on deploy), then the web.
3. Rollback: clear the keys, and web push turns off. The table can stay.

## Open questions
None that change the build.

## Result
**Not shipping (Nov 18 2026). You decided the web shows the same in-app notifications as the app, every type, in the Notifications page and the header bell, with no browser push.**

- The built code was dropped before any push or deploy.
- The VAPID keys were removed from Railway.
- Nothing reached production.
