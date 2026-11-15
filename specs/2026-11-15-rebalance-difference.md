# Rebalance trades only the difference

## Goal

A rebalance sells only what's above target and buys only what's below it, the way smallcase applies an update, instead of selling the whole position and buying it all back. Someone 5% off target trades about 5% of the basket, not 200%, so they pay a fraction of the swap fees and slippage.

## Context

On `main` and deployed (see `specs/2026-11-14-rebalance.md` for the feature):

- `rebalancePlan` (`basquet-backend/src/modules/orders/plans.ts`) makes sell legs for **every unit** of every stock (`sellLegs(holdings, ALL_PPM)`) and holds those shares (`holdShares`).
- `executeOrder` → `finishSell` (`execute-order.ts`) puts all the sale proceeds on hold, then `splitByWeights(proceeds, target)` makes buy legs for **every stock** at target weights. The buy step spends from hold and returns any leftover to cash.
- If the buy-back is rejected, the order fails, proceeds go to cash, and cost is cut by `ALL_PPM` (all of it), since everything was sold.
- Cost basis: a rebalance doesn't change cost today (`addCost` only runs for `buy`, `reduceCost` only for sales), which is right: the money stays in the position.
- Reference: smallcase sells removed stocks in full, sells the excess of overweight ones, buys new and underweight ones, and aims "to minimize the rebalance cost" (smallcase blog, Rebalancing 101).

Constraints: money in integer micros, weights in bps (money-correctness); files under 150 lines; the worker must stay safe to re-run.

## Scope

- In: backend rebalance planning and buy-back only. The routes, the app screens and the confirm step stay as they are.
- Out: adding new money in a rebalance (smallcase's example tops up; ours funds buys only from what the sells raise). Tax lots. Auto-rebalancing.

## Approach

1. **New pure module `src/modules/orders/rebalance-legs.ts`** (unit tested, no DB):
   - `rebalanceSellLegs(holdings, target, minLegMicros)`: total = sum of holding values. For each held stock, target value = total × targetBps / 10 000. A stock not in the target sells **all** its units. A stock above target sells `excess = value − targetValue`, with quantity = `units × excess / value` (rounded down). Legs under `minLegMicros` are dropped, except full exits of removed stocks, which always sell so nothing is stranded.
   - `rebalanceBuyLegs(holdingsAfterSell, proceeds, target)`: total = remaining value + proceeds. Shortfall per target stock = max(0, total × bps / 10 000 − value). Proceeds are split in proportion to shortfall, each leg rounded down, the leftover micros added to the biggest leg so legs sum exactly to `proceeds`. If every shortfall is 0 (prices moved while selling), split by target weights (today's `splitByWeights`).
2. **`rebalancePlan`** uses `rebalanceSellLegs` instead of `sellLegs(…, ALL_PPM)`. If no legs are left, it refuses with `422 on_target` ("This basket is already on target"). `amountMicros` becomes the sum of the sell legs (what moves), not the whole position. `sellPpm` = sold value ÷ position value, in ppm, so a failed buy-back can cut cost by exactly what was sold.
3. **`finishSell`** (rebalance branch): after posting the sale to hold, read the basket's remaining holdings and use `rebalanceBuyLegs(remaining, proceeds, target)` instead of `splitByWeights(proceeds, target)`.
4. **Failed buy-back** (`run` in `execute-order.ts`): `reduceCost(…, sellPpm)` instead of `ALL_PPM`, and the message says "Part of this basket was sold and the money is in your cash balance".
5. `REBALANCE_MIN_LEG_MICROS = 1_000_000n` ($1) next to the other order limits, so we don't place swaps worth cents.

Reuse: `holdingsOf`, `totalValue`, `holdShares`, `weightsAt`, `postSell`, `postBuy`, the existing hold/remainder flow.

## Data and API changes

None to the schema or routes. `POST /orders {kind:"rebalance"}` can now return `422 on_target`. An order's `amountMicros` for a rebalance now means "value traded", which is what the activity row and notification already read as the amount.

## Edge cases and failure modes

- Already on target or only tiny drifts: `422 on_target`, nothing placed. The app shows the API message.
- The maker removed a stock: sold in full, even under $1. The maker added a stock: it has the biggest shortfall and gets bought.
- Prices move between sell and buy: buy legs are worked out after the sale from fresh holdings, so they aim at the real gap.
- A stock with no price: `holdingsOf` value 0 with units > 0. Drift is unknowable, so refuse with `422 no_price` rather than guess.
- Sell rejected: as today, the held shares are released and nothing moved.
- Buy rejected: the proceeds go to cash, cost is cut by `sellPpm`, and the notice says part was sold.
- Worker retry after the sell settled: as today, existing buy legs mean it goes straight to the buy step (legs are written once in `finishSell`).
- Open order on the basket: refused as today (`order_open`).

## Invariants

- Buy legs sum exactly to the sale proceeds. The buy step never spends more than is on hold (existing check), and the unspent remainder returns to cash.
- Sell quantities never exceed units held. Units are moved to `selling` at placement, as today.
- Cost basis is unchanged by a successful rebalance, and cut by exactly the sold share when the buy-back fails.
- No new money: a rebalance never takes from cash.

## Acceptance criteria

- [x] A basket 5% off target places sell legs worth about 5% of its value, only for overweight or removed stocks.
- [x] Buy legs go only to underweight or new stocks, sum to the proceeds, and leave the position within about 0.5% of target with steady prices.
- [x] A maker's update that drops a stock sells all of it; one that adds a stock buys it.
- [x] Rebalancing a basket that's on target returns `422 on_target` and places nothing.
- [x] A failed buy-back leaves only the sold part in cash and cuts cost by that share.
- [x] Existing rebalance, sell and order-safety tests pass; new unit tests cover `rebalance-legs.ts`.

## Test plan

- Unit: `rebalance-legs.ts`, covering 5% drift, a removed stock, an added stock, all legs under $1, a leftover-micros sum check, and shortfalls that hit 0 after a price move.
- Integration (`test/sell-rebalance.test.ts`, `rebalance-versions.test.ts`): update the expectations from full sell/buy to partial; add on_target and a failed buy-back.
- By hand on the local stack: drift a test basket by changing a price, rebalance from the iPhone simulator, and check the legs in the DB and the new weights on the basket page.

## Rollout

Backend only: deploy the API and worker together (the worker runs `finishSell`). No migration. Orders placed before the deploy and still mid-flight finish with whichever code picks them up. Both paths are safe because the buy legs are computed from whatever was actually sold. Rollback is a redeploy of the previous image.

## Open questions

None. The $1 minimum leg and "no new money" are the defaults above. Say if you want either changed.

## Result

Built in `basquet-backend` as specified:

- `src/modules/orders/rebalance-legs.ts`: `rebalanceSellLegs` and `rebalanceBuyLegs`, with eight unit tests in `test/rebalance-legs.test.ts`.
- `rebalancePlan` sells only the excess, refuses with `on_target` or `no_price`, and records `amountMicros` (the value traded) and `sellPpm`.
- `finishSell` works out the buy-back from the holdings left after the sale.
- A failed buy-back cuts cost by `sellPpm` and says that part of the basket was sold.
- Integration tests now cover partial legs, `on_target`, and a failed buy-back with partial cash. The weights-update test expects `on_target` for a holder who is still on their own mix. All 244 backend tests pass.

Checked by hand on the local stack: Chip Kings drifted 6.1% on a $216 position. The rebalance sold $13.14 of NVDA, bought $13.14 of MU, and left drift at 0.01%. The old code would have traded the whole $216 twice.

Changed from the spec: the iPhone app needed three small changes, because `on_target` is new.

- Rebalance-all skips baskets that are already on target instead of failing the whole run, and says "Already on target" when nothing traded.
- The single-basket screen treats `on_target` as done rather than as an error.
- The rebalance copy now says only the difference trades.

Checked in the simulator: Chip Kings at 54/46 against a 60/40 target sold $11.96 of MU, bought $11.96 of NVDA, and showed "back on target". The web app's rebalance dialog isn't updated yet; that's app-first, per the current focus.
