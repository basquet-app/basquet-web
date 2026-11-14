# Send a gift to an email address

## Goal
Senders can type an email address instead of an @handle. The person gets an email saying a gift is waiting, signs in with that email, and claims it. Today a gift only reaches a Basquet @handle or a link the sender shares by hand.

## Context
- Gifts: `basquet-backend/src/modules/gifts/` — `gifts.routes.ts` (POST /gifts takes `toHandle`), `gift-money.ts` (`sendGift` moves cash into escrow, `claimGift` places the buy, `refundGift`), `expire-gifts.ts` (daily sweep, 30-day window), `gift-notices.ts` (in-app + push via `notify`).
- Schema `src/db/schema/gifts.ts`: `recipientId` (handle gifts, only that person can claim) or null (open link, anyone can claim once).
- No email is stored anywhere in our database. Privy holds each person's verified email; `src/modules/auth/privy-users.ts` `linkedAccountsOf` already reads Privy's linked accounts (used for X in `privy-x.ts`).
- Sign-in is email-code only (Privy) on web and iPhone, so "the person who owns this email" = "the person who signs in with it".
- No email provider exists in the backend. A Resend account is connected to this workspace, so Resend is the assumed provider.
- UI: iPhone `src/app/gift.tsx` (To: @handle field, "Leave it empty to get a link"), web gift modal (`features/gifts/`), claim screens (iPhone `app/claim/[code].tsx`, web `features/gifts/ClaimGift.tsx`).
- Deadline Dec 5. No US persons; eligibility check at claim stays as is.

## Scope
- In: To field accepts an email; one "gift waiting" email on send; one reminder email 5 days before expiry; email gifts claimable only by someone signed in with that email; existing users matched by email also see it in Received with push; privacy policy line.
- Out: email for anything else (receipts, marketing, digests); X-handle gifts; bounce handling beyond logging; editing the email after sending.

## Approach
1. **Schema (migration):** `gifts.recipient_email text null`, stored lowercased and trimmed. A gift is a handle gift (`recipient_id`), an email gift (`recipient_email`, plus `recipient_id` when the address already belongs to a user, see 3), or an open link (both null). Index on `lower(recipient_email)` where status = 'pending'. `users.email text null` (verified address from Privy, refreshed at sign-in), unique index on lower(email).
2. **Verified email on users:** `sync-wallet.ts` (runs at sign-in) also reads the Privy `email` linked account and saves it to `users.email`. Never taken from client input.
3. **Send:** `SendBody` gets `toEmail` (zod email, max 254). `toHandle` and `toEmail` are mutually exclusive. If a Basquet user already has that verified email, store `recipient_id` too (they get the in-app notice and push as today) — the sender is never told whether the address belongs to someone.
4. **Email out:** new `src/modules/email/` — `resend.ts` (one client, `RESEND_API_KEY`), `gift-emails.ts` (templates). Sent through the existing pg-boss queue after the send transaction commits, keyed by gift id so a retry never sends twice. From `Basquet <gifts@basquet.trade>`. Content: "@sender sent you $25 of Big Tech", basket logos, the sender's message (escaped, already length-capped), a Claim button to `app.basquet.trade/gift/CODE`, "Sign in with this email to claim it", expiry date, one line on what Basquet is, help@basquet.trade. Plain-text part too. No tracking pixels.
5. **Reminder:** `expire-gifts.ts` sweep also sends one reminder for pending email gifts 5 days before `expires_at` (dedupe flag `reminded_at`).
6. **Claim rule:** `claimGift` refuses an email gift unless the claimer's `users.email` equals `recipient_email` (403 `wrong_email`: "This gift was sent to a different email. Sign in with that address to claim it."). So the emailed link is not a bearer pass.
7. **Received list:** `/gifts/received` also returns pending gifts where `recipient_email = users.email`.
8. **iPhone + web UI:** To field placeholder "@handle or email", helper "Leave it empty to get a link you can send anyone." Done screen for email: "We emailed name@example.com. They have 30 days to claim it." Sent list shows the address. Claim screen for a signed-in person with the wrong email shows the message from step 6 with Sign out / Use another email.
9. **Privacy policy (landing `src/content/privacy.ts`):** add "Resend, to email someone a gift you sent them: their email address and the gift details" and that we keep your verified email to match gifts sent to it.

## Data and API changes
- Migration: `gifts.recipient_email`, `gifts.reminded_at`, `users.email` + indexes.
- `POST /gifts` body: `{ basketId, amount, toHandle? | toEmail?, message? }`. Response unchanged; sent-gift DTO gains `toEmail` (sender only).
- `GET /gifts/:code` (public) never returns the email.
- Env: `RESEND_API_KEY` on api + worker. DNS for basquet.trade: Resend's SPF/DKIM (and a DMARC record) — the user adds these in Cloudflare.

## Edge cases and failure modes
- Typo'd email: gift waits, reminder goes to the same wrong address, refunds at day 30. Sender can cancel from Gifts any time (existing).
- Address belongs to a US person / blocked country: they sign in, eligibility fails, gift auto-returns (existing `returnGiftsFor`, extended to email gifts).
- Resend down: queue retries with backoff; the gift exists regardless; sender's Done screen doesn't wait on the email.
- Same email gifted repeatedly by one sender: rate limit 10 email gifts per sender per day.
- Someone changes their Privy email later: `users.email` refreshes at next sign-in; gifts follow the address they were sent to.
- Sender gifts their own email: 422 (same as gifting your own handle).

## Invariants
- Money moves exactly as a handle gift: escrow at send, claimer paid at claim, refund on cancel/expiry/ineligible. Ledger totals stay zero.
- An email gift can only be claimed by an account whose Privy-verified email matches. Never trust a client-sent email.
- One "gift waiting" email and at most one reminder per gift.
- The recipient's email is never shown to anyone but the sender, and never in the public gift endpoint, OG image or logs.

## Acceptance criteria
- [ ] Sending to an email creates a pending gift and one email arrives with a working Claim link.
- [ ] Signing in with that email shows the gift in Received and Claim works; signing in with another email gets the wrong-email message.
- [ ] Existing user with that email also gets the in-app notice and push.
- [ ] Reminder arrives 5 days before expiry, once; expiry refunds as today.
- [ ] Public gift page and OG image never show the address.
- [ ] Ledger totals zero in every test.

## Test plan
Backend vitest: send to email (new and existing user), claim with right/wrong email, reminder once, expiry/ineligible refunds, rate limit, email job dedupe (fake Resend). Simulator: send from iPhone, open the emailed link, claim. Web: same in the preview. One real send to the user's own inbox on production after deploy (with their OK).

## Rollout
Migration first (additive), backend + worker, then web; iPhone in the next build. Needs `RESEND_API_KEY` and DNS before turning it on; until then the To field keeps accepting handles only (flag `GIFT_EMAIL_ENABLED`). Rollback: flag off; columns stay.

## Decisions (2026-11-15)
1. Provider: Resend. The user adds `RESEND_API_KEY` in Railway and Resend's DNS records in Cloudflare.
2. Email gifts are locked to that email: only someone signed in with it can claim.
3. One reminder email 5 days before expiry.

## Result
- Schema (migration `0033_gift_email`): `users.email` (unique on `lower(email)`), `gifts.recipient_email`, `emailed_at`, `reminded_at`, partial index on pending `lower(recipient_email)`.
- Verified email: `auth/privy-email.ts` `LookupEmail` (Privy linked account `email`; seeded dev accounts have none), `users/verified-email.ts` (`syncEmail` always asks Privy, `verifiedEmail` uses the stored one first). Refreshed at `/me/wallet/sync`; cleared on account deletion.
- `POST /gifts` takes `toEmail` (exclusive with `toHandle`): `invalid_email` 422, own address `own_gift` 422 (checked against Privy's record), `email_gift_limit` 429 after 10 email gifts in 24h, `email_gifts_off` 503 in production without `RESEND_API_KEY` (this replaces the `GIFT_EMAIL_ENABLED` flag). An address that already belongs to someone also sets `recipient_id` (notice + push); the sender sees `to: null` either way.
- Claim: `wrong_email` 403 unless Privy's current email for the claimer matches. Received and `returnGiftsFor` include gifts waiting at the person's email. Public `GET /gifts/:code` never has the address; `toEmail` is only in the sender's sent list and send response.
- Email: `modules/email/` (Resend over fetch, Idempotency-Key `gift-email:<id>` / `gift-reminder:<id>`, from `Basquet <gifts@basquet.trade>`, HTML + text, escaped, no images). Worker queue `gift-emails` every minute sends the first email and one reminder within 5 days of expiry; development without a key logs the email. `APP_URL` (default https://app.basquet.trade) builds the Claim link.
- Apps: To field "@handle or email"; sent screen "Gift sent to …" / "We emailed them a link. Only that email can claim it, within 30 days."; sent rows show the address; wrong-email claim shows the message with "Sign in with another email" (iPhone screen, web inline). Checked in the simulator (send, dev log, wrong-email claim) and the web preview (form, validation, sent list).
- Not done: basket logos in the email; bounce handling beyond logging.
