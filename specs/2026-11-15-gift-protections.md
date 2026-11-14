# Gift protections

## Goal
Make it hard to lose money through gifts: to someone who got into your account, to a leaked link, or to a phishing message. Ships on its own, before or alongside gift-by-email (`2026-11-15-gift-by-email.md`).

## Context: what already holds
- Codes: 26 characters from 31 (~128 bits), uniform; `GET/POST /gifts/:code` rate-limited to 20/min per client (`gifts.routes.ts`).
- Money: sender's cash moves to the gift's escrow account at send (`gift-money.ts` `sendGift`); claim locks the gift row, checks status, expiry, own-gift and handle recipient, then pays escrow to the claimer in one transaction; idempotent by gift id. Ledger totals stay zero (tests).
- Eligibility checked at send and claim; ineligible recipients' gifts return automatically (`return-gifts.ts`).
- Web analytics scrub gift codes from URLs (`lib/observability/analytics.ts` `scrubGiftCode`). The public gift endpoint and OG image never show the code.

## Gaps found (2026-11-15)
1. **No amount cap.** `SendBody.amount` has no maximum (withdrawals cap at $10,000 a time). Someone with access to your email can send your whole balance to themselves as links in seconds.
2. **No step-up.** Sending a gift on iPhone needs only an open session; no Face ID / passcode.
3. **Open links are cash.** Posted publicly, the first claimer wins, and the share screen doesn't say so.
4. **Links in messages.** The 280-character message can carry a URL; once gifts arrive by email that's a phishing vector under our domain.
5. **Quiet sends.** The sender gets an in-app notice and push for each gift, but nothing outside the app that would catch a takeover.

## Approach (each item independent)
A. **Caps (backend):** max $500 per gift; max $1,000 sent per sender per rolling 24h (pending + claimed, cancelled excluded). 422 `above_gift_limit` / `daily_gift_limit` with the remaining amount. Constants in `gift-money.ts`; checked inside the send transaction with the user row locked.
B. **Face ID / passcode before sending (iPhone):** `expo-local-authentication` on the swipe-to-send for gifts (and withdrawals), falling back to the device passcode; skipped if the device has neither. Needs a new build (fits build 19).
C. **Open-link safety:** share screen and Done screen say "Anyone with this link can claim it. Send it to one person, not in a public post." Plus a per-account limit on claiming open links: 5 per 24h (429 `claim_limit`), so one account can't sweep many leaked links.
D. **No links in messages (backend + both apps):** reject messages containing URLs or domains (422 `message_links`, "Gift messages can't include links"); apps show it under the field.
E. **Sender email on each gift (needs gift-by-email's Resend setup):** "You sent $25 of Big Tech as a gift link. Not you? Contact help@basquet.trade." to the sender's verified email.

## Edge cases
- A cap change never affects gifts already sent.
- Daily cap counts by `created_at`, so cancelling a gift frees its amount.
- Face ID declined or failed: nothing is sent; the swipe resets.
- Claim limit counts claims of open links only, not gifts addressed to you.

## Invariants
- Caps and limits are enforced on the server; the apps only explain them.
- No change to escrow, claim or refund money movement.

## Acceptance criteria
- [ ] A $501 gift, or the gift that would take today's total past $1,000, is refused with the remaining amount shown.
- [ ] iPhone asks for Face ID before a gift (and withdrawal) is sent.
- [ ] Share/Done screens warn that anyone with a link can claim it.
- [ ] A sixth open-link claim in 24h is refused.
- [ ] A message with a link is refused on web and iPhone.

## Test plan
Backend vitest for A, C, D (limits, edges, ledger zero). Simulator for B (Face ID enrolled/not enrolled via the Simulator's Features menu) and the copy in C/D. Web preview for C/D.

## Rollout
Backend first (A, C, D), web copy, iPhone in build 19 (B). E after Resend is set up.

## Decisions (2026-11-15)
- Build C (link safety) and D (no links in messages). Then the user asked for the one protection judged best: A (caps, $500 / $1,000).
- B (Face ID) not now. E comes with gift-by-email.

## Result
- C: warning on the To hint and the link-ready screen (web and iPhone); `claim_limit` 429 after 5 open-link claims in 24h (`gift-money.ts` `OPEN_CLAIMS_PER_DAY`, `gifts.repo.ts` `countOpenClaimsSince`). Not done: web's link-ready dialog still has Share to X, which posts the link publicly.
- D: `src/lib/text.ts` `hasLink`; `message_links` 422 in `POST /gifts`; iPhone shows it under the message field, web as a toast.
- A: `MAX_GIFT_MICROS` $500 and `DAILY_GIFT_MICROS` $1,000 per rolling 24h (cancelled excluded) in `sendGift`, with the user row locked; `above_gift_limit` / `daily_gift_limit` 422 saying what's left. iPhone shows it under the amount chips (checked in the simulator), web as a toast.
- Tests: `test/gift-protections.test.ts` (backend 220 passing).
