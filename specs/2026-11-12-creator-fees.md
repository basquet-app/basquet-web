# Creator fees on baskets

## Goal

A person who builds a basket can set a fee of 0.25%, 0.5% or 1%. Each time someone else buys that basket, the fee goes to the creator's wallet in USDC. It travels in the same transaction as the buy, so people have a reason to make baskets worth copying, and there's no new contract.

## Context

All of this is on `main` in `basquet-backend`. None of it is deployed yet.

- **Baskets:** `src/db/schema/catalog.ts` `baskets` has `curatorId`, `curated` (Basquet's own picks), `copiedFromId` and `unlistedAt`. User baskets are made by `POST /baskets` and `POST /baskets/:id/copy` (`src/modules/my-baskets/my-baskets.routes.ts`, `insertBasket` in `my-baskets.repo.ts`). Copies get the source's weights unchanged, and there is no route to edit weights.
- **Placing a buy:** `buyPlan` in `src/modules/orders/plans.ts` moves the full amount from `cash` to `hold` and splits it into legs with `splitByWeights` (`legs.ts`). `placeOrder` (`placement.ts`) is the single entry point for buys, gift claims and recurring buys.
- **Executing a buy:** `executeOrder` (`execute-order.ts`) calls `ChainExecutor.execute`. `aerodromeExecutor` (`src/chain/aerodrome-executor.ts`) sends one atomic batch from the buyer's Privy wallet, built by `basketCalls` in `aerodrome.ts` (approve, then swap per leg), with gas sponsored and the Builder Code appended. A retry checks the transaction it already recorded and never sends again.
- **Recording the fill:** `postBuy` (`settle.ts`) takes `sum(fills)` out of `hold`. `postRelease` returns the whole `order.amountMicros` to cash when a buy fails.
- **Ledger:** double entry (`src/ledger/ledger.ts`). `post` is idempotent by `txnKey`, and every posting must balance per asset.
- **Money between users today:** gifts move only in the ledger, with no on-chain transfer. Creator fees must not copy that: the USDC has to actually arrive in the creator's wallet.

Constraints:
- Due Dec 5.
- Integer micros everywhere (`src/lib/money.ts`).
- Files stay under 150 lines.
- Base mainnet USDC only.

## Scope

**In:**
- A `creator_fee_bps` setting on user baskets (0, 25, 50 or 100), chosen when the basket is built.
- The fee is taken from buys of that basket by anyone except the creator. That includes recurring buys and gift claims.
- An on-chain USDC transfer to the creator inside the same batch as the swaps.
- Ledger postings, and the fee stored on the order.
- Showing the fee:
  - the fee on the basket page
  - a fee line on the Buy screen
  - an "earned" notice to the creator
  - total earnings on the creator's own basket page
- Both web and mobile builders get a fee picker. Both basket pages and buy screens show the fee.

**Out:**
- Fees on sells, rebalances and sell-one-stock.
- Changing the fee after the basket is created (copy it to change it).
- Paired coins, index tokens and vaults.
- A Basquet platform fee.
- Robinhood Chain.
- Leaderboard of top earners. The leaderboard is parked anyway.

## Approach

1. **Schema:**
   - `baskets.creator_fee_bps` integer, not null, default 0, with a check constraint `IN (0, 25, 50, 100)`.
   - `orders.creator_fee_micros` bigint, not null, default 0.
   - `orders.fee_recipient_id` uuid, null, referencing `users`.
2. **Who gets paid:** new `src/modules/orders/creator-fee.ts` with `creatorFee(db, basket, buyerId, amountMicros)`. It returns `{ recipientId, walletAddress, amountMicros } | null`.
   - The rate comes from the original basket: a copy pays the original's creator at the original's rate, so copying can't dodge the fee.
   - It returns null for any of these:
     - Basquet's own curated baskets
     - a rate of 0
     - the buyer is the recipient
     - the recipient has no synced wallet
     - the recipient deleted their account (`unlistedAt` set on their basket, or an anonymised user)
     - the fee rounds down to 0 micros
   - Fee = `amountMicros * bps / 10_000`, rounded down.
3. **`buyPlan`:**
   - Calls `creatorFee`.
   - Holds the full amount as today.
   - Splits only `amountMicros - fee` into legs.
   - Saves `creatorFeeMicros` and `feeRecipientId` on the order through `insertOrder`.
4. **Executor contract:** `ExecutionRequest` (`src/chain/executor.ts`) gains `fee?: { to: Address; amountMicros: bigint }`, and `ExecutionResult` gains `feeMicros: bigint`.
5. **Aerodrome executor:**
   - When there's a fee, `basketCalls` adds a plain `USDC.transfer(to, amount)` to the same batch. Every swap and the fee land together or none do.
   - On a retry, it checks the receipt for the fee transfer the same way it already checks swap transfers (`sum(transfers, USDC, wallet, to)`).
6. **Simulated executor:** echoes the fee back, so dev, tests and the ledger behave the same as production.
7. **Settlement:** `executeOrder` passes `fee` for `kind === "buy"` only. `postBuy` gains an optional fee and posts it under the same fill `txnKey`:
   - `hold −fee`
   - `cash(recipient) +fee`
   - It stays balanced and idempotent with the fill.
   - `addCost` records `spent + fee` as the buyer's cost, because the fee is part of what they paid.
8. **Failure:** no change is needed. `postRelease` already returns the full `order.amountMicros`, fee included, because the batch reverted and nothing was sent.
9. **Notice:** after the fill, the creator gets "You earned $0.13 from Chip Kings" (new notice type in `order-notices.ts`, and a push through the existing alerts path). PostHog gets `creator_fee_paid` with `{ basketId, feeMicros }`.
10. **API:**
    - `POST /baskets` accepts `creatorFeeBps`.
    - Basket responses include `creatorFeeBps`, and `earnedMicros` only for the creator.
    - A buy quote shows the fee before confirming; see the next section.
11. **Clients, web and mobile:**
    - **Builder** (`features/builder/DetailsStep` on web; the mobile builder's last step): fee chips None / 0.25% / 0.5% / 1%, defaulting to None. Copy: "You earn this on every buy by someone else."
    - **Basket page:** a "Creator fee 0.5%" row, shown only when it's above 0.
    - **Buy screen** (`features/trading`): a "Creator fee $0.13" line under the amount. The confirmation reads "$24.87 goes into the basket".
    - **Creator's own basket page:** "You've earned $X".

## Data and API changes

- **Migration** `0021_creator_fees.sql`: the three columns above and the check constraint. The defaults make it backward compatible.
- **`POST /baskets` body:** `{ name, description?, weights, creatorFeeBps?: 0|25|50|100 }`. Any other value returns 422 `invalid_fee`.
- **`POST /baskets/:id/copy`:** unchanged. A copy stores `creator_fee_bps = 0` itself and pays through `copiedFromId`.
- **`GET /baskets/:id`:** adds `creatorFeeBps: number` (the effective rate, resolved through `copiedFromId`), and `earnedMicros: string` when the viewer is the creator.
- **`POST /orders`, buy:**
  - The response order adds `creatorFeeMicros: string`.
  - New `GET /baskets/:id/quote?amount=` returns `{ amountMicros, creatorFeeMicros, investedMicros }`, so clients show the fee without rebuilding the rule. If that's too much for now, clients compute `amount * bps / 10000` (rounded down) and the server stays the source of truth.
- **Env:** none.

## Edge cases and failure modes

- **Creator buys their own basket:** no fee.
- **Creator has no wallet yet:** no fee for that order, and nothing accrues to be paid later. Stated in the builder copy.
- **Creator deletes their account:** fees stop. Their basket is already unlisted.
- **Tiny buys:** the minimum is $5. At 0.25% that's $0.0125, which is fine in micros. A fee that rounds to 0 is skipped.
- **Copy of a copy:** `copiedFromId` points at the basket that was copied. Resolve to the root by following the chain, which is at most a few hops, capped at 5.
- **Retry after the batch was sent:** the existing recorded-transaction check covers it. The fee is in the same transaction, so it can never be sent twice.
- **Fee recipient wallet is a contract or a blocklisted address:** a USDC transfer to a blocklisted address reverts the whole batch, and the buy fails with a clear reason. In that case, retry once without the fee (`fee_recipient_id` set null, logged to Sentry).
- **Gift claims:** the recipient's claim is a buy, so the fee comes out of the gift amount. The gift card shows the invested amount.
- **Recurring buys:** charged the fee at the rate when the plan runs. The rate can't change, so the rate stays fixed.

## Invariants

- The fee is never taken unless the swaps fill. It's one atomic batch, and the ledger posts under the fill key.
- `fee + sum(legs) == order.amountMicros` for every buy.
- Ledger: the creator's `cash` gain equals the on-chain USDC transfer to their wallet, to the micro.
- The fee is never above 1% of the buy, and never charged to the creator themself.
- A retried job never sends a second transfer (Privy idempotency key plus the recorded transaction).
- Sells, rebalances and sell-stock orders always have `creator_fee_micros = 0`.

## Acceptance criteria

- [ ] A basket built at 0.5% and bought for $25 by someone else puts $0.125 USDC in the creator's wallet and invests $24.875, in one transaction.
- [ ] A buy of a copy of that basket also pays the original creator 0.5%.
- [ ] The creator buying their own basket pays no fee.
- [ ] A failed or reverted buy returns the full $25 to cash, and the creator gets nothing.
- [ ] A retried execute job doesn't double-pay (test with the simulated executor and a stubbed sender).
- [ ] The basket page, Buy screen and builder show the fee on web and mobile. The creator sees what they've earned.
- [ ] `POST /baskets` with `creatorFeeBps: 30` returns 422.
- [ ] Backend, web and mobile tests, lint, typecheck and builds pass.

## Test plan

- **Backend unit tests:**
  - `creatorFee` across every null case and the rounding.
  - `buyPlan` legs that add up to amount minus fee.
  - `postBuy` with a fee: balanced, idempotent.
  - `basketCalls` with a fee: the transfer is last, the approve total is unchanged.
  - Retry matching with a fee transfer in the receipt.
- **Backend integration:** buy → fill → creator cash and notice; buy → reject → full release; copy → original creator paid.
- **Clients:** builder fee chips, basket fee row and buy fee line render, in web (Vitest) and mobile (Jest).
- **By hand:** one real $5 buy on Base mainnet between two test accounts. Check the transfer on Basescan and the balances in both apps.

## Rollout

1. Migrate first. It's additive with defaults, so the running API is unaffected.
2. Deploy the backend. Existing baskets have a 0 fee, so nothing changes until someone builds a basket with a fee.
3. Ship web, then mobile through EAS.
4. Rollback: set every `creator_fee_bps` to 0 (one SQL statement). The code path then never adds a transfer.

## Open questions

1. **Copies:** should buying a copy pay the original creator, as written, or the person who made the copy, or nobody?
2. **Rates:** a fixed 0.25 / 0.5 / 1% menu, as written, or any value from 0.25% to 1%, like Bankr?
3. **Basquet's own cut:** should Basquet take part of the fee (for example 20%) or none for now? Taking a cut adds a second transfer and a treasury address env var.
4. **Legal:** creators earning from other people's purchases could be read as paid investment advice in some countries. Is it OK to ship before legal review, with the Terms saying fees are for building the basket, not advice?

## Result

_Filled in after building._
