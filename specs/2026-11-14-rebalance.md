# Rebalance as a feature

## Goal

People can see when a basket they hold has drifted from its target weights, get told when it's drifted a lot, and put any one basket back on target in one tap. When a basket's maker changes its weights, holders get an update to review and accept, like smallcase. Nothing trades without the holder tapping.

## Context

What exists today, on `main` in all three repos and deployed:

- **Rebalance order:** `POST /orders` with `{ kind: "rebalance", basketId }` (`basquet-backend/src/modules/orders/orders.routes.ts`). `rebalancePlan` in `plans.ts` sells the whole position; `executeOrder` (`execute-order.ts`) then buys back at the basket's current weights with what the sale raised. A buy-back that fails leaves the money in cash and says so.
- **Rebalance UI:** web `RebalanceButton` (`basquet-web/src/features/portfolio/RebalanceButton.tsx`) and iPhone `useRebalance` (`basquet-mobile/src/features/portfolio/useRebalance.ts`) rebalance *every* held basket at once, from Portfolio (web) or the Home and Portfolio menus (iPhone). There's a confirm step and the trading gate.
- **Holdings:** `holdingsOf` (`src/modules/portfolio/holdings.ts`) reads units and value per basket and stock from the ledger. Nothing stores the weights a person bought at.
- **Weights:** `basketWeights` table (`src/db/schema/catalog.ts`). There's no route to change a basket's weights after it's made; copies take the source's weights.
- **Alerts:** `sendPriceAlerts` (`src/modules/alerts/price-alerts.ts`) is a pg-boss job that notifies holders once per close day, respecting `users.alerts`. Drift alerts follow the same pattern.
- **Wrong copy:** basket pages say "Rebalanced every quarter" (`BasketHero` on web and iPhone), but nothing rebalances automatically.

Constraints: due Dec 5; integer micros and basis points for money and weights; files under 150 lines; only 3 iOS builds left this month, so the iPhone part ships in one build after a full simulator pass.

## Scope

**In:**
1. Drift: how far each held basket is from its target, shown on the basket page, the portfolio row and the rebalance sheet.
2. Per-basket rebalance from the basket page and each portfolio row, with a sheet showing current vs target weights before you confirm. The existing rebalance-all stays.
3. Drift alerts: a daily job tells holders when a basket drifts past 5%, at most once a week per basket.
4. Weight updates by the basket's maker (Basquet admins for curated baskets), versioned. Holders get a notification and a "Weights updated" card with the changes, and can accept (rebalance to the new weights) or keep their current mix.
5. Replace "Rebalanced every quarter" with what's true: "Weights updated Nov 14" (latest version date) or nothing for a basket that's never changed.

**Out:**
- Automatic rebalancing without a tap.
- Rebalancing to a custom target the holder sets.
- Changing the rebalance trade itself from sell-all-then-buy (see Open questions).
- Creator fees on rebalances (already out in the creator-fees spec).

## Approach

1. **Drift math** (`basquet-backend/src/modules/portfolio/drift.ts`, pure and tested): for one position, actual share per stock = its value ÷ position value, in basis points. Drift = half the sum of |actual − target| across stocks, i.e. the share of the basket sitting in the wrong place. Also return per-stock `{ ticker, actualBps, targetBps }`. Target is the holder's accepted weight version (step 4), else the basket's current weights.
2. **Expose drift:** add `driftBps` and `weights: [{ ticker, actualBps, targetBps }]` to each `/portfolio` position (`portfolio.service.ts`), and a `GET /baskets/:id/position` for the signed-in holder (value, drift, weights, whether a weight update is waiting). A position with a stock that has no price skips drift rather than guessing.
3. **Per-basket rebalance UI:**
   - Web: `RebalanceSheet` (new, `src/features/portfolio/`) opened from a Rebalance button on the basket page (holders only, `BasketHero`) and from each `HomeBaskets`/portfolio row menu. Shows a current vs target bar per stock, the drift, "Sells and buys back at target weights. Gas-free." and Confirm. Reuses `rebalanceAll` with one id.
   - iPhone: same sheet as a screen, `src/app/rebalance/[id].tsx`, with the swipe to confirm; entry points on the basket screen and portfolio rows.
   - A drift chip ("4% off target") on held basket rows when drift ≥ 2%; "On target" otherwise on the basket page.
4. **Weight versions:**
   - Schema: `basket_weight_versions (basket_id, version, weights jsonb, note text, created_at)`; `baskets.weights_version int`. Migration copies today's `basketWeights` in as version 1. `basketWeights` stays the current version so buys don't change.
   - `user_basket_targets (user_id, basket_id, version)`: the version a holder last bought or rebalanced at. Written by `postBuy` and the rebalance buy-back (`settle.ts`). Backfilled to version 1 for every current holder.
   - `PUT /baskets/:id/weights` (`my-baskets.routes.ts`): the maker only, or an admin for curated baskets. Same validation as building a basket (2 to 10 tradable stocks, sums to 10,000 bps), at most once a day per basket, optional note. Writes the new version and replaces `basketWeights` in one transaction.
   - Notify every holder whose target version is older: "Big Tech changed its weights" linking to the basket's update card. Respects `users.alerts`.
   - Rebalance buys back at the holder's chosen version: accepting the update means the newest; "Keep my mix" rebalances to their current target version.
5. **Weight update UI:** web and iPhone "Weights updated" card on the basket page for holders with an older version: per-stock old → new weights, the maker's note, "Rebalance to new weights" and "Keep my current mix". Makers get an "Edit weights" action on their own basket, reusing the builder's weights step. Admins edit curated baskets from `/admin`.
6. **Drift alerts:** `sendDriftAlerts` (`src/modules/alerts/drift-alerts.ts`), daily after prices sync, registered in `src/jobs/register-jobs.ts`. Notifies holders with drift ≥ 5%, deduped per user and basket for 7 days (notification `dedupeKey`). Opens the rebalance sheet.
7. **Copy:** remove "Rebalanced every quarter"; show the latest version date when `weights_version > 1`.

## Data and API changes

- Tables: `basket_weight_versions`, `user_basket_targets`; column `baskets.weights_version`.
- `GET /portfolio`: positions gain `driftBps`, `weights[]`, `targetVersion`, `latestVersion`.
- `GET /baskets/:id/position` → `{ valueMicros, driftBps, weights[], targetVersion, latestVersion, update?: { weights[], note, createdAt } }`; 404 when you don't hold it.
- `PUT /baskets/:id/weights` `{ weights: [{ ticker, weightBps }], note? }` → `{ basket, version }`; 403 not the maker, 409 changed already today, 422 invalid weights.
- `POST /orders` rebalance gains optional `targetVersion` (defaults to the holder's current target).
- New notification kinds: `rebalance_drift`, `weights_updated`.

## Edge cases and failure modes

- A stock in the basket stops being tradable: rebalance blocked with the reason, as buys are today.
- Position too small to rebalance (a leg rounds to zero): "Too small to rebalance".
- An open order on the same basket (a buy, sell, recurring buy or gift claim still settling): rebalance waits, with "Finish the open order first".
- Buy-back fails after the sell: money stays in cash, the order says so, target version unchanged.
- Maker removes a stock that holders own: their update card shows it going to 0%; accepting sells it.
- A basket that's been copied: the copy doesn't follow the original's updates.
- Double tap or retry: one rebalance per basket per idempotency key, as now.
- Prices missing or stale: no drift shown and no drift alert for that basket.
- Trading off or not eligible: the existing trading gate.
- Guest or non-holder: no drift and no Rebalance.

## Invariants

- A rebalance only ever trades the holder's own units in that basket.
- Value after ≈ value before, minus slippage; the order records both.
- Ledger postings balance per asset; `hold` is empty when the order closes.
- A weight update never moves anyone's money; only the holder's own tap does.
- Weights always sum to 10,000 bps in every version.

## Acceptance criteria

- [ ] A held basket shows its drift and per-stock current vs target on web and iPhone.
- [ ] Rebalancing one basket leaves the others untouched and lands within 1% of target per stock.
- [ ] A basket past 5% drift sends one alert, not again for 7 days.
- [ ] The maker changes weights; holders are notified, see the diff, and either accept (rebalanced to the new weights) or keep their mix (drift measured against their old target).
- [ ] New buys use the newest weights.
- [ ] "Rebalanced every quarter" is gone; updated baskets show the update date.
- [ ] Rebalance-all still works.

## Test plan

- Unit: drift math (on target, one stock off, a missing price, rounding); version selection; weights validation; alert dedupe.
- Backend integration: weight update writes a version and notifies only older-version holders; rebalance to a chosen version; open-order block; too-small position.
- Local end to end with simulated execution: buy, move prices, check drift, alert, rebalance, update weights, accept and keep.
- Web in the browser at phone and desktop widths; iPhone in the simulator only, then once in TestFlight in the next batched build.

## Rollout

1. Backend migration and backfill (versions = 1, targets for current holders), then the API. Safe to deploy first: nothing changes for users.
2. Web UI and the copy fix; deploy.
3. Drift alerts job on.
4. iPhone UI in the next batched build after a full simulator pass.
Rollback: hide the UI; the tables are additive.

## Open questions

1. **Cheaper rebalance trades?** Today a rebalance sells everything and buys it all back: two full swaps, so double the slippage. Trading only the difference (sell what's overweight, buy what's underweight) costs much less but changes the money path. Do it now, or keep sell-all for launch?
2. **Drift alert threshold:** 5%, at most weekly. OK?
3. **Who can change a community basket's weights:** only its maker, or should holders of copies also get updates from the original?

## Result

To be filled in after building.
