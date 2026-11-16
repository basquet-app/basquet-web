# Gift claims in one transaction

## Goal
When someone claims a gift, the stocks should land in their wallet in a single Base transaction: the sender's wallet buys the basket and the swaps deliver the stock tokens straight to the claimer. Today it is two transactions (a USDC transfer from sender to claimer, then a buy from the claimer's wallet), and Basescan shows the first as a plain USDC transfer, which doesn't read as "you got stocks".

## Context
- Sending a gift (`basquet-backend/src/modules/gifts/gift-money.ts`, `sendGift`): ledger only. The sender's cash moves to `gift:<id>:escrow`; the USDC stays in the sender's Privy wallet.
- Claiming (`claimGift`): ledger moves escrow to the claimer's cash, then places a normal buy order for the claimer (idempotency key `gift:<id>`), whose plan holds that cash.
- Executing that order (`modules/orders/execute-order.ts`): for a buy with a gift, `fundFromGift` (`modules/orders/gift-funding.ts`) first sends the USDC from the sender's wallet to the claimer's (`executor.transfer`, recorded as `gifts.transfer_tx_hash`); if the sender can't pay, the gift bounces (money back to the sender, gift cancelled, both told). Then the buy runs from the claimer's wallet like any buy.
- The swap batch (`chain/aerodrome.ts`, `basketCalls(legs, recipient, deadline)`) already takes a `recipient`: today it is always the paying wallet.
- `chain/aerodrome-executor.ts`: quotes, the fair-price check, the transfer-policy preflight (`policiesAllow`, checking sender, receiver and executor for each stock), a dry run, then `sendOnce` through Privy with the builder code; fills are read from the receipt as transfers into each pool from the wallet and out of the pool to the wallet.
- The claimer's wallet doesn't need trading switched on for a gift today only if the transfer lands first; the buy itself needs their wallet delegated. With this change it doesn't need it at all.

## Scope
- In: gift claims buy from the sender's wallet with the claimer as the swap recipient, in one transaction; fills read from the receipt with the right payer and receiver; the bounce path unchanged in meaning; the claimer's ledger and position unchanged in meaning.
- Out: changing how gifts are sent, cancelled or returned; normal buys, sells and rebalances; the app (no change needed beyond what already shipped).

## Approach
1. `ExecutionRequest` gains an optional `recipient` (address). `aerodromeExecutor.execute` uses it as the swap recipient; the paying wallet stays `wallet`.
2. Preflight: the transfer-policy check uses the recipient as the receiver on buys (and the paying wallet as sender), so a stock that can't be delivered to the claimer is refused before anything is sent.
3. Fills: on buys, USDC paid is read from the paying wallet into the pool; units received from the pool into the recipient.
4. `execute-order.ts`, for an order with a gift: skip `fundFromGift`'s transfer; run the buy with `wallet = sender's wallet`, `recipient = claimer's wallet`, `executionId = "<orderId>:buy"` (unchanged, so a retry checks the same transaction).
5. A rejection from that buy (sender's wallet can't pay, policy refusal, dry run fails) goes through the existing gift bounce: the claimer's held dollars go back to the sender's cash, the gift is cancelled, both are told, with the reason. Nothing moved on chain.
6. Gifts already funded the old way (a `transfer_tx_hash` is recorded but the buy hasn't filled) finish the old way: the buy runs from the claimer's wallet. Only gifts with no transfer yet use the new path.
7. `gifts.transfer_tx_hash` stays for history; new claims leave it empty and the order's `tx_hash` is the one transaction.

## Data and API changes
- No migration. No new routes or env vars.
- `ExecutionRequest.recipient?: string`.

## Edge cases and failure modes
- Sender's wallet no longer holds the gift's USDC (spent elsewhere): the dry run fails, the gift bounces as today.
- Sender's wallet lost delegation: `Trading isn't enabled on this wallet yet` rejection, gift bounces.
- Claimer has no wallet yet: claim waits for the wallet as today (`requireWallet`), since we need their address as the recipient.
- A stock token's transfer policy refuses the claimer as receiver: refused in preflight, gift bounces with that reason.
- Retry after a crash: `sendOnce` finds the recorded transaction for `<orderId>:buy` and only checks it; never a second send.
- Price moves past slippage between quote and inclusion: the transaction reverts, nothing moves, the gift bounces (same as any buy revert today, and the details are logged).

## Invariants
- A gift moves money on chain at most once: one transaction from the sender's wallet, or none.
- The claimer's ledger is unchanged in meaning: escrow to claimer cash at claim, cash to the basket on fill; their position's cost is the gift amount actually spent.
- If the transaction doesn't confirm, every ledger hold is released back to the sender's cash.
- Stocks bought for a gift arrive only in the claimer's wallet, never the sender's.

## Acceptance criteria
- [ ] Claiming a gift produces one Base transaction from the sender's wallet that swaps USDC and delivers the stock tokens to the claimer's wallet, with the builder code.
- [ ] The claimer's portfolio shows the basket with the right value and cost; the sender's balance is unchanged at claim (it already dropped when sending).
- [ ] A claim whose sender can't pay bounces exactly as today, with both people told.
- [ ] Gifts funded the old way before the deploy still complete.

## Test plan
- Backend unit tests with a fake executor: the gift buy uses the sender's wallet and the claimer as recipient; fills credit the claimer; a rejection bounces; an already-funded gift takes the old path.
- Aerodrome executor tests: recipient is passed to `basketCalls`; preflight checks the recipient as receiver; fills read payer and receiver correctly from a receipt.
- One real $5 gift on production between two of your accounts: check the single transaction on Basescan (stock tokens arriving at the claimer's address) and both ledgers.

## Rollout
1. Deploy API, then worker. No migration.
2. Rollback: redeploy the previous worker; gifts claimed meanwhile have either filled (fine) or not been sent (they run the old way).

## Open questions
None.

## Result
Built as specced (backend only, no migration).
- `ExecutionRequest.recipient` (`chain/executor.ts`); `aerodrome-executor.ts` sends bought stocks to it, checks the stock's transfer policy with it as receiver, and reads fills from the paying wallet (USDC in) and the recipient (stocks out). A recipient with sell legs is a programming error and throws.
- `modules/orders/gift-funding.ts`: `fundFromGift` (the USDC transfer) is replaced by `giftBuy`, which returns the sender's wallet as payer and the claimer's address as recipient for a claim with no transfer recorded; gifts already transferred the old way return nothing and buy from the claimer's wallet as before. Its `bounce` keeps the old meaning (claimer's hold back to the sender, gift cancelled, both told) and now also logs the failure details.
- `execute-order.ts` passes that payer and recipient on the buy; a rejection on a gift buy bounces the gift instead of releasing to the claimer.
- Tests: executor delivers to the recipient and fills from it (`test/aerodrome.test.ts`); gift claims trade from the sender's wallet to the claimer with no transfer, old-way gifts keep the claimer's wallet, and a refused buy bounces (`test/gift-transfer.test.ts`). All 276 backend tests pass.
- Not yet checked on production: one real $5 gift between two accounts, to see the single transaction on Basescan.
