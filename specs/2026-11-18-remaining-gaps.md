# Remaining gaps: web and backend match the app

## Goal
Close the small gaps left after parity Part 2 and the earlier specs, doing what the iPhone app does wherever it has an equivalent.

## Context
Gaps came from the Not done and Follow-up lines in `2026-11-15-gift-protections.md`, `2026-11-15-gift-by-email.md`, `2026-11-15-activity-log.md` and `2026-11-18-web-add-funds-and-parity.md`. Your instructions: "do same as app"; theme and Privacy follow the app (remove them); gift emails get logos and bounce handling.

## Scope
- In: gift link sharing, the low-balance step in buy, refreshing holdings, theme/Privacy, the app version in the request log, an admin timeline, gift email logos, gift email bounces.
- Out: light theme, Privacy storage (the app has neither).

## Approach
1. **Gift link screen (web).** `GiftSentDialog` loses Share to X; Done and Share gift link stay, like `basquet-mobile/src/app/gift.tsx`.
2. **Low balance (web).** In `BuyFlow` and `BuyPanel`, an amount over your balance swaps Buy for Deposit (`DepositButton`, primary), like the app's `OrderForm`.
3. **Holdings refresh (web).** New `components/session/RefreshEvery.tsx` calls `router.refresh()` every 60 s while the tab is in front, on home, portfolio and the basket page, matching the app's 60 s portfolio refetch. Stock prices already stream.
4. **Theme and Privacy (web).** Already removed earlier to match the app (commit 5a66b07). The unused "appearance" skeleton end is deleted.
5. **App version (app + backend).** The app sends `x-app-version: "1.0.0 (20)"` on every request (`constants/app-version.ts`, shared with Settings). The backend stores it in `request_log.client_version` (migration 0044), keeping only values shaped like a version, and the timeline returns it.
6. **Admin timeline (web).** `/admin/timeline`: search a handle, see their requests and events newest first (with Older/Newest paging), and open a request's trace.
7. **Gift email card (web + backend).** `/gift/[code]/card.png` serves the gift's share card (sender, amount, the basket's stock logos) at a fixed address. The ".png" keeps it out of the location check, because mail image proxies fetch from the US. The email shows it once, linked to the claim page. Coinbase's logo URLs redirect and return octet-stream, so mail clients can't show them directly.
8. **Bounces (backend).** `POST /webhooks/resend` is Svix-signed (`RESEND_WEBHOOK_SECRET`). The Svix check moves to `src/http/svix.ts`, shared with Privy. On `email.bounced`, the gift is found by its `gift` tag (sent with each email) or else by the address, and `gifts.email_bounced_at` is set (migration 0045). No reminder follows, and the sender gets one notice: "Your gift email didn't arrive".

## Data and API changes
- Migrations 0044 (`request_log.client_version`) and 0045 (`gifts.email_bounced_at`), both nullable column adds.
- New env var `RESEND_WEBHOOK_SECRET` (api service). Until it's set, the webhook refuses every call.
- New route `POST /webhooks/resend`. New web routes `/gift/[code]/card.png` and `/admin/timeline`.

## Acceptance criteria
- [x] Gift link screen has no Share to X.
- [x] Over-balance buy shows Deposit instead of Buy (dialog and panel).
- [x] Home, portfolio and basket pages refresh holdings every 60 s while visible.
- [x] Request rows from the app carry its version; junk values are dropped.
- [x] Admin can see a person's timeline and a request trace.
- [x] Gift emails show the gift card image and nothing else that loads.
- [x] A signed bounce marks the gift once, skips its reminder and tells the sender once. Unsigned calls get 401.

## Rollout
Backend first (migrations run on deploy), then web, then the app build. After deploy, you create the webhook in Resend (endpoint `https://<api host>/webhooks/resend`, event `email.bounced`) and paste its signing secret into Railway as `RESEND_WEBHOOK_SECRET`.

## Result
Built Nov 18 2026. Backend: 330 tests pass. Web: 116 tests, type check and lint pass. App: 113 tests and type check pass. `/gift/<code>/card.png` was checked locally and returns a PNG. Not checked by hand: the admin timeline signed in as an admin, and a real bounce from Resend.
