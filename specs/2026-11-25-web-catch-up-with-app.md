# Web catch-up with the app (Nov 23–24 changes)

Status: built 2026-11-25, not committed or deployed. The Part A spike was skipped at your request; you're testing it yourself.

## Goal

The web does what the app does since builds 35–36: one-off trades without "Allow trading", the new Deposit, the cost
details before you trade and what filled after, and the small trust fixes. Someone switching between the app and the web
shouldn't notice a difference.

## Context

- The web matches the app up to Nov 22 (`specs/2026-11-23-web-app-parity.md`). Since then the app shipped:
  - `ed5ae70`: one-off trades signed on the phone;
  - `27bbaf5` and `c716762`: Deposit redesign and short address;
  - `668e718`: trust fixes.
- **Backend is ready, no change needed.** `execute-order.ts` sends every non-recurring order through the signing path
  when the wallet doesn't hold Basquet's key (`placedInApp`). `GET /orders/:id` returns `toSign`, and
  `POST /orders/:id/signature` takes `{executionId, signature}`. Today the web never gets there, because
  `TradeGate` / `useTradingGate` ask for Allow trading first.
- **Privy web can sign the same request.** `@privy-io/react-auth` 3.51.3 exports `useAuthorizationSignature()`.
  - Its `generateAuthorizationSignature({version: 1, method: "POST", url, body, headers})` signs with the user's key.
  - It canonicalises the payload itself.
  - Its `headers` accepts `privy-app-id`, `privy-idempotency-key` and `privy-request-expiry`.
  - It returns `{signature}`.
- App reference code:
  - Signing: `basquet-mobile/src/lib/trade-batch.ts`, `src/services/sign-trade.ts`, `waitForOrder` in `src/services/orders.ts`.
  - Deposit: `src/features/wallet/{DepositBalance,DepositSteps,UsdcAddress}.tsx`.
  - Trade costs: `src/features/trading/{OrderCosts,OrderDone,OrderSplit}.tsx` and `src/constants/order-copy.ts`.
  - Sign-in: `src/features/auth/ResendCode.tsx`.
  - US-person checkbox: `src/features/eligibility/EligibilityFields.tsx`.
- The web already has `viem`. It doesn't need `canonicalize`, because Privy's hook canonicalises.

## Scope

- **In:** Parts A–D below, on the web only.
- **Out:**
  - Withdrawals, which still need Allow trading. That's an open question for the app too.
  - Recurring buys, sending gifts and Ask plans keep the Allow trading screen, as in the app.
  - App-only fixes: the keyboard bar, the Home flash and the native Apple sheet.
  - Any backend change.

## Approach

Each part ships on its own, in this order.

### Part A: one-off trades without Allow trading (largest)

0. **Spike first.** In the local web app signed in to a test account without Basquet's key:
   - sign a zero-value batch with `generateAuthorizationSignature`;
   - send it through the backend's existing path;
   - confirm one sponsored transaction carrying the Builder Code, with no Privy pop-up in the browser.

   This is the same test the phone passed. If Privy shows a confirm window on web, stop and come back with what it shows.
1. `src/lib/trade-batch.ts` (new): `isTradeBatch` and `toMicros`.
   - Copied from the app with its tests, because the repos share no package.
   - Only approvals to the two Aero routers, swaps that pay out to this wallet, and at most one USDC transfer of exactly
     the creator fee.
2. `src/services/client/sign-trade.ts` (new): `useSignTrade()`.
   - Find the embedded wallet's Privy id in `user.linkedAccounts`.
   - Check that `toSign.url` is that wallet's `/rpc` and that `isTradeBatch` passes.
   - Call `generateAuthorizationSignature` with the three headers taken from `toSign`.
   - `POST /orders/:id/signature`.
   - A refusal or failure is reported to Sentry as `trade_sign_failed` and is not retried.
3. `src/services/client/orders.ts`:
   - `placeOrder(…, sign?)` signs each `toSign.executionId` once while it polls, the same as the app's `waitForOrder`.
   - `rebalanceAll` polls each order it places, signing as it goes, instead of fire-and-forget. Otherwise a rebalance on a
     wallet without the key would wait 10 minutes and expire.
4. Gates:
   - `useBuyOrder`: ask only for a recurring buy (`CADENCE[frequency]`), as the app's `order.repeats`.
   - `useSellAll`, `HolderRebalance`, `RebalanceButton`: no gate.
   - `ReceivedGifts`: drop the gate too. A claim never needs it, and this row was missed in `b3dacf6`.
   - `useSendGift` and `usePlan`: keep the gate.
5. `TradeGate` in `BuyPanel`: show `TurnOnTrading` only when the chosen frequency repeats, not before every first trade.
6. Tests:
   - `isTradeBatch`: allowed and refused batches.
   - `useSignTrade`: refuses another wallet's url and a non-trade batch.
   - `placeOrder`: signs once, sends nothing when there's no `toSign`.
   - Gates: a one-off buy with trading off places the order; a weekly buy opens the approval.

### Part B: Deposit like the app

1. Privy-only card funding (already written, uncommitted):
   - `DepositFlow` drops the Coinbase hosted checkout;
   - `test/deposit-flow.test.tsx` covers it.
2. `src/components/wallet/DepositBalance.tsx` (new): "Cash balance", the amount, and a live dot with "Watching for your USDC".
   It uses the session's cash and the existing 30 s check while open (`useWalletCheckWhileOpen`).
3. `UsdcAddress.tsx`:
   - The USDC and Base tags, the QR, and the address as `shortAddress` (first and last four).
   - Copy address is the one lime action, Share beside it.
   - Copy and Share still give the full address.
   - The Base warning moves into the steps.
4. `src/components/wallet/DepositSteps.tsx` (new): the app's three steps and the warning, with the same words.
5. `DepositFlow` order: balance, address card, steps, then "No USDC yet?" with Privy's "Buy with card or Apple Pay"
   at the bottom.

### Part C: what a trade costs and what filled

1. `src/constants/order-copy.ts` (new):
   - `NO_NETWORK_FEE = "$0.00 · paid by Basquet"`;
   - `PRICE_LIMIT_NOTE`, copied from the app.
2. `src/features/trading/OrderCosts.tsx` (new):
   - Rows: Network fee, then "Total" (buy) or "You get about" (sell).
   - The price-limit note below.
   - Shown above the button in `BuyPanel`, `BuyFlow` and `ConfirmSellDialog`.
3. `OrderSplit`: each stock's detail adds `· ≈0.0123 sh`, from the live price, and stays empty until prices load.
4. `BoughtDialog`:
   - takes the filled order;
   - lists "What you got" / "What you sold" with the existing `features/activity/OrderLegs.tsx`;
   - adds "View order details" to `/activity/order:<id>`.

### Part D: small fixes

1. Sign-in: `src/features/auth/ResendCode.tsx` (new) under the code field.
   - "Resend code in 0:30", then "Resend code".
   - It calls `useEmailSignIn`'s `send`, which needs to return whether it worked.
2. `WelcomeForm`:
   - "I’m not a US person" becomes a checkbox; the whole row ticks it.
   - Adds a "Why we ask" link to the tokenized-stocks lesson.
   - Needs a `Checkbox` in `components/forms`.
3. "all time" after the change on Portfolio (`PortfolioMobile`, `PortfolioSummary` / `PortfolioHeader`) and Home's balance.
4. `GiftForm`: "Not claimed in 30 days? It comes back to you." under the existing balance line.
5. Dead gift links (`GiftView`: missing, claimed, gone): "See <basket>" when we know the basket, otherwise "Browse baskets".
6. To check while building, and fix if missing:
   - `BasketShareImage` and the basket OG image show the top three stocks instead of a red return when a basket is down;
   - the stock and basket charts' end tag uses the live price, not the last history point.

## Edge cases and failure modes

- **Signing:**
  - The browser tab is closed after placing an order: the order expires after 10 minutes with "You didn't confirm this
    trade in time", and nothing is bought.
  - Two tabs poll the same order: the server keeps one signature and answers 409 `not_waiting` to the other, which is
    ignored.
  - A wallet that already holds Basquet's key: there's no `toSign`, and the server signs as today.
  - An external wallet (not Privy embedded): no Privy wallet id, so no signature, and the order expires. Today web
    sign-in only creates embedded wallets, so this is noted, not handled.
- **Rebalance-all** with several baskets: each order gets signed in turn. While it runs, the button stays in its
  loading state.
- **Deposit:** while there's no wallet yet, it shows the existing "still being set up" line; the balance shows a skeleton
  until loaded.
- **Resend:** a failed send keeps the countdown at 0 and shows the existing error.

## Invariants (Part A moves money)

- The web signs only a batch that passes `isTradeBatch` for this person's own wallet, for an order this tab just placed.
- Each execution is signed at most once per tab. The server accepts one signature per execution, only while it's
  waiting and in time.
- Recurring buys, gifts sent and Ask plans never go through browser signing. They keep needing Basquet's key.

## Acceptance criteria

- [ ] Spike: a zero-value batch signed in the browser lands as one sponsored transaction with the Builder Code, and no
  Privy window appears.
- [ ] A signed-in account without Allow trading buys, sells, sells one stock and rebalances on the web, with no approval
  screen.
- [ ] A weekly or monthly buy, sending a gift and starting an Ask plan still open Allow trading.
- [ ] Claiming a gift from the Gifts list doesn't open Allow trading.
- [ ] Deposit shows the balance with "Watching for your USDC", the short address card, the three steps, and card or
  Apple Pay under "No USDC yet?". Copy gives the full address.
- [ ] Buy and Sell show the network fee, the total or "You get about", the price-limit note and estimated shares; the
  done dialog lists what filled and links to the order.
- [ ] Resend code works after 30 s; the US-person row is a checkbox with "Why we ask"; "all time" shows on the change; the
  gift form says when an unclaimed gift comes back; dead gift links lead to a basket.
- [ ] Typecheck, lint, tests and `next build` pass.

## Test plan

- **Unit:** as listed in Part A, plus `OrderCosts`, `ResendCode` (countdown, resend resets it) and `DepositFlow` order.
- **By hand:** local web against production with a test account. Do the spike, then a $1 buy and sell that you tap
  yourself (I don't place real trades). Check each screen at 375 px and 1280 px, in Chrome and Safari.

## Rollout

- One commit per part, each deployed with `railway up --service web` from a clean origin/main after your go-ahead.
- Part A depends on the spike passing. B–D don't depend on A.
- Rollback: redeploy the previous web build. The backend doesn't change, so there's nothing to migrate.

## Open questions

1. **Coinbase review:** the web's Coinbase card tab came back on Nov 20 for Coinbase's review. Is it fine to remove it
   now (Part B.1), or does Coinbase need to keep seeing it on the site?
2. **Copied signing code:** OK to copy `isTradeBatch` from the app (with tests) rather than set up a shared package
   before Dec 5?

## Result

**Built 2026-11-25.** Uncommitted, not deployed.

- **Part A:**
  - `src/lib/trade-batch.ts`, copied from the app, with its tests; `123n` literals became `BigInt(...)` because the web targets an older JavaScript version.
  - `components/session/useSignTrade.ts` signs with Privy's `useAuthorizationSignature`. It's exposed as `signTrade` on the auth context from `PrivyBridge`, so pages without Privy get a no-op.
  - `placeOrder(…, keys, { sign })` and `waitForOrder` sign each `toSign` once, reporting failures as `trade_sign_failed`.
  - `rebalanceAll` now follows each order and signs it.
  - Gates: only recurring buys (`TradeGate needsKey`, `useBuyOrder`) ask; sell, sell-all, rebalance and Gifts-list claims don't. Sending gifts and Ask plans still ask.
  - **Not done:** the browser spike. Whether Privy shows a window on the web is unconfirmed until you test.
- **Part B:**
  - Privy-only card funding.
  - `DepositBalance` (live dot, cash re-read every 30 s while open), the short-address card, `DepositSteps`, then "No USDC yet?" with the card button.
  - `LiveDot` extracted from Live trades; `TokenNetwork` removed.
- **Part C:**
  - `OrderCosts` in the buy panel and buy modal; network fee and price note in Sell all.
  - Estimated shares from live quotes in `OrderSplit`.
  - The done dialog lists what filled and links to the order.
- **Part D:**
  - `ResendCode` (30 s).
  - `CheckboxRow` for "I’m not a US person" with "Why we ask" (`/learn#tokens`).
  - "all time" on the balance change.
  - The balance and 30-day line on the gift form.
  - Dead gift links lead to the gift's basket.
  - A losing basket's share card leads with "N stocks in one basket".
  - The stock chart's end tag uses the live price.
- **Checks:** typecheck, lint (one earlier warning in `api/browser.ts`), 222 tests and `next build` pass. Checked on localhost against production: the basket page shows costs and estimated shares; the stock chart's tag matches the header price. Signed-in screens (Deposit, signing) aren't checked by hand.
