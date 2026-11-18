# Web: "Add funds" by card, then parity with the app

## Goal
1. Coinbase's reviewers couldn't approve Onramp because app.basquet.trade has only a Deposit button, which asks for an onchain transfer (support case 500PC00000ox1ksYAA, Nov 18). The web gets an **Add funds** button: pay by card or Apple/Google Pay through Coinbase, and USDC lands in the person's own wallet.
2. The web then closes the gaps with the mobile app.

## Context
- **The backend is ready, and neither app uses it yet.**
  - `GET /onramp/limits` returns `{ available, maxUsd }`. Production is `{ available: true, maxUsd: 5 }` (Coinbase's trial cap until approval).
  - `POST /onramp/session {amount}` creates a single-use Coinbase session for USDC on Base to the person's synced wallet (never an address from the request) and returns the hosted checkout URL.
  - Credits arrive through the existing purchase sync (`src/modules/onramp/coinbase-purchases.ts`, `sync-deposits.ts`) under `deposit:onramp:`.
  - CDP keys are set on the production API.
- **Web today:** `src/components/wallet/DepositButton.tsx` + `DepositFlow.tsx` show the wallet address and QR. It's used in `TopBarAction`, `HomeMobile` and `EmptyPortfolio`.
- **The parity check (Nov 18) found the web is wired to the real backend for nearly everything.** Buy, sell, deposit, withdraw, Turn on trading, builder, copy, edit weights, rebalance, recurring, gifts, feed, people, ask, learn, settings and delete account all work.
- **Real gaps:**
  1. No stock page. Stock rows and search hits for stocks link to a basket instead.
  2. No live prices. The web shows server-rendered prices only and never uses `/stream/prices`.
  3. Charts: basket charts show 1M/6M/1Y, while the app shows 1H/1D/1M/1Y. Portfolio charts have no 1H/1D. No B/S/G trade marks.
  4. Settings that look like they save but don't: Privacy switches, the Preferences theme switch, and every notification switch except "price moves".
  5. No X disconnect (`DELETE /me/x`) and no blocked-people list (`GET /me/blocked`).
  6. Gift recipient: the web has no people suggestions as you type.
- **Not needed on web:** push notifications and the intro carousel (both native-only).
- **Constraints:**
  - Keep the web's own design (memory: don't restyle the web; the Figma mobile layouts are for the native app).
  - Tailwind only, files of 150 lines or fewer, reuse existing atoms.
  - Next 16: read `node_modules/next/dist/docs/` before writing code (AGENTS.md).

## Scope
- **In, Part 1 (ship first, unblocks Coinbase approval):** Add funds on web.
- **In, Part 2:** gaps 1–6.
- **Out:** a mobile Add funds button (a separate change, next app build), web push, and new backend features beyond those listed.

## Approach — Part 1: Add funds
1. `src/services/client/onramp.ts`: `onrampLimits()` (GET `/onramp/limits`) and `startOnramp(amount)` (POST `/onramp/session` → `{ url }`).
2. `src/features/wallet/AddFundsDialog.tsx`:
   - Amount presets: $5 / $25 / $50 / $100, filtered to what's at or below `maxUsd`. While the cap is $5, only $5 shows, with the line "Card payments are limited to $5 while Coinbase reviews Basquet."
   - A custom amount field.
   - The "Pay with Coinbase" button opens the returned URL in a new tab, falling back to the same tab if pop-ups are blocked.
   - Copy: "Pay by card, Apple Pay or Google Pay. USDC arrives in your wallet in a few minutes."
3. `src/components/wallet/AddFundsButton.tsx`: primary button labelled **Add funds**, placed next to Deposit everywhere Deposit appears (`TopBarAction`, `HomeMobile`, `EmptyPortfolio`) and in the buy flow when the balance is too low. Hidden when `available` is false.
4. **After checkout:** show "Payment started. Your balance updates when Coinbase sends the USDC." and refresh the session's balance query, using the same wallet check as Deposit.
5. **Sign-in and setup:** signed-out people go through sign-in first. With no wallet yet, the button runs the existing ensure-wallet step before opening.

## Approach — Part 2: parity
1. **Stock page** `src/app/(app)/stocks/[ticker]/page.tsx`: price, today's move, a chart (`/stocks/:ticker/history`, 1H/1D/1M/1Y), the baskets that hold it, your holding, and "Sell this stock" using the existing `SellStockButton`. Stock rows and search hits link here.
2. **Live prices:** a client `PriceStreamProvider` (EventSource on `/api/stream/prices`, retried with jitter) that updates prices in place, with periodic refetch as the fallback. It reuses the API rewrite in `next.config.ts`.
3. **Charts:** basket and portfolio charts get 1H/1D/1M/1Y (portfolio also ALL), with the 1H/1D labels and "Since Oct 23" logic ported from mobile `lib/range-dates.ts` and B/S/G marks ported from `lib/trade-marks.ts`.
4. **Settings:**
   - Notification switches save to `PATCH /me` (`alerts`, `pushPrefs`), as on mobile.
   - The Privacy and Preferences theme switches stay visible but are marked "Coming soon" and disabled (see open question 1).
   - Add X disconnect and a blocked-people list.
5. **Gifts:** people suggestions while typing a recipient, using the endpoint mobile `PeopleSuggest` uses.

## Data and API changes
None. Everything listed already exists on the backend.

## Edge cases and failure modes
- **Onramp:**
  - `503 onramp_unavailable` → hide the button.
  - `422 above_maximum` → show the backend's message.
  - `502 onramp_failed` → "Couldn't start adding funds. Try again in a moment."
  - Rate limited (10 a minute) → the same retry message.
- **The person closes Coinbase's tab:** nothing is charged and nothing changes.
- **Double clicks:** the button disables while the session is created. Each click creates a new single-use session, which is harmless.
- **Live prices:** if the stream drops, polling takes over. Browser tabs in the background pause the stream.

## Invariants
- Money only ever goes to the wallet the backend synced from Privy. The web never sends an address.
- The web never handles card details; Coinbase's hosted page does.

## Acceptance criteria
- [ ] Signed in on app.basquet.trade, "Add funds" is visible on home, the empty portfolio and the top bar. It opens Coinbase checkout preset to $5 USDC on Base for my wallet.
- [ ] A completed $5 card purchase shows up as a deposit in Activity and the balance.
- [ ] Stock rows open a stock page with a working chart and sell.
- [ ] Prices on the web update every ~15 s without a reload.
- [ ] Basket and portfolio charts offer 1H/1D, show trade marks, and label short histories "Since …".
- [ ] No setting looks like it saves when it doesn't.

## Test plan
- Unit tests:
  - Onramp client errors map to the right messages.
  - Preset filtering by `maxUsd`.
  - Range labels and trade marks ported from mobile with their tests.
- By hand in the browser:
  - Add funds signed out, without a wallet, and normally.
  - The Coinbase page opens with the right amount. I won't complete a card payment; that one is yours.
  - Stock page, live price changes, chart ranges.
- Then: `npm run typecheck`, lint, tests and `next build`.

## Rollout
1. Part 1 ships alone first: the web deploys via its usual pipeline. Then you reply to the Coinbase case: "Add funds is on app.basquet.trade after signing in."
2. Part 2 follows in small batches (stock page, live prices, charts, settings, gifts).
3. No backend deploy is needed.

## Open questions
1. **Privacy and Preferences theme switches.** Mark them "Coming soon" and disabled (recommended, nothing removed)? Or add backend storage so they really save?
2. **Coinbase reviewer access.** Do they need a demo login? Add funds needs a signed-in account with a wallet, and the reviewers may not be able to sign up from their location if it's blocked.

## Result
**Part 1 shipped Nov 18 2026; it's live on app.basquet.trade.**

Change from the spec: card payment lives inside **Deposit**, as a Card tab next to USDC on Base, instead of a separate Add funds button (your call: "it's the same thingy").

**What's in it**
- `src/services/client/onramp.ts`, `src/components/wallet/CardDeposit.tsx`, and an updated `src/components/wallet/DepositFlow.tsx`.
- Quick amounts follow the backend's limit, which is $5 during Coinbase's trial.
- An amount over the limit shows "Up to $5 at a time by card" and disables Pay.
- The tabs hide when the onramp is unavailable.

**Not done**
- The buy-flow shortcut for a low balance.
- A real card purchase. That's yours to complete.

**Part 2 built Nov 18 2026; deployed with the later web deploys the same day.**
1. **Stock pages** at `/stocks/[ticker]`.
   - The header shows a live price and today's move.
   - The chart offers 1H/1D/1M/1Y and marks your trades in baskets that hold the stock.
   - Below the chart, the baskets that hold it. Beside it, a "Buy in a basket" panel with the builder.
   - Search hits for stocks and basket stock names link to the page. The backend still sends stock hits to a basket for the app.
2. **Live prices.** One `/stream/prices` connection through the web's own `/api`, open while the tab is in front, checked to stream through the proxy. Stock rows and the stock page update in place, with polling every 15 s while the stream is down.
3. **Charts.**
   - Basket and stock charts offer 1H/1D/1M/1Y (6M dropped, like the app); the portfolio also has ALL.
   - Time labels on 1H/1D.
   - B/S/G marks from the portfolio's trades.
   - The "Since …" labels already existed on web.
4. **Settings.**
   - Every notification switch saves to the account (Off target added, matching the app).
   - X disconnect: unlinks in Privy, then `DELETE /me/x`.
   - A Blocked people list with Unblock under Privacy.
   - Open question 1, settled by the recommendation: the Privacy switches and the theme picker are shown but disabled, marked "Coming soon".
5. **Gifts:** people suggestions while typing a recipient. Emails and yourself are skipped.

**Not done**
- The buy-flow low-balance shortcut.
- Basket values (as opposed to stock prices) update on a page load, not live.
- Light theme.
- Privacy storage.
