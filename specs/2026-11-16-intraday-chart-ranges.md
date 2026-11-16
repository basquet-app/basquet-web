# Live prices, and 1H and 1D on every chart

## Goal
Stock prices in the app move while you watch (refreshed every 15 seconds instead of every 5 minutes), and every big chart (portfolio, basket, stock) gets 1H and 1D ranges, so people can see how today is going.

## Context
- Prices: `syncPrices` (`basquet-backend/src/modules/catalog/sync-prices.ts`) runs every 5 minutes (`jobs/register-jobs.ts`, `*/5`). Per stock it reads the pool price (two Aerodrome quotes, a $5 buy and the sell back), checks it against the issuer's reference value, runs a $100 depth check (two more quotes), and writes the price to `prices` and today's row in `price_history` (one close per New York trading day). Nothing in between is kept, so there is no data for a 1H or 1D line.
- 18 stocks are listed on production.
- App: React Query `staleTime` 60s (`api/query-client.ts`) and no `refetchInterval` anywhere, so a screen left open never updates its prices.
- Ranges: backend `PERIODS = { 1M, 6M, 1Y, ALL }` (`catalog/basket-stats.ts`), used by `/stocks/:ticker/history`, `/baskets/:id/history`, `/portfolio/history` (`catalog/history.routes.ts`). App: `RANGES` (`constants/copy.ts`), `Period` (`types/basket.ts`), `range-dates.ts`, `services/stock.ts` (`PERIODS`), `services/catalog.ts` (`SERIES_PERIODS`), `services/portfolio.ts`, charts `BasketChart.tsx`, `BalanceChart.tsx`, the stock page, all drawn by `components/charts/LineChart.tsx`. B/S marks placed by day (`tradeMarks`).
- Tokenized stocks trade on Base pools around the clock, so prices move outside US market hours and on weekends.

## Scope
- In: a 15-second live price loop; storing a price every minute; app screens with prices refreshing every 15 seconds; ranges become 1H, 1D, 1M, 1Y, ALL (6M replaced); time labels and time-placed B/S marks on 1H/1D.
- Out: a paid market-data feed (the pool price is what trades fill at, so it is the price we show); websockets/streaming; candles; the web app.

## Approach
1. Live loop in the worker: every 15 seconds, for each tradable stock, read the pool price (the two $5 quotes) and keep it only if the existing trust rules pass (a fresh reference value within 15%, or a reviewed stock). Writes `prices`. The 5-minute `syncPrices` stays as is (depth check, switching stocks off, `price_history`). A run still going when the next is due is skipped, never stacked. Cost: 18 stocks × 2 quotes every 15s ≈ 144 RPC reads a minute.
2. New table `price_ticks (ticker, at timestamptz, price_micros)`, primary key `(ticker, at)`. The live loop upserts one row per stock per minute (`at` rounded down to the minute), so 1H has 60 points and 1D 1,440 (sent thinned to 288, one per 5 minutes).
3. Retention: a daily job deletes ticks older than 2 days (~52,000 rows kept).
4. Backend `PERIODS`: `1H` and `1D` added, `6M` removed from what the app asks for (still accepted, so older builds keep working). For 1H/1D:
   - `/stocks/:ticker/history`: that stock's ticks in the window.
   - `/baskets/:id/history`: growth of 1 from the ticks, the way `basketIndex` does it with daily closes; a stock missing a tick reuses its last one.
   - `/portfolio/history`: value at each point = units held at that moment (from filled orders up to then) × that tick's price, plus cash at that moment, ending with the live total. A buy in the last hour shows as a step.
   - Points carry `at` (ISO time) alongside `day`.
5. App:
   - `refetchInterval: 15_000` on the queries that show prices (stock, basket, portfolio, holdings, the 1H/1D histories) while the screen is focused and the app is in the foreground; 1M/1Y/ALL histories stay as they are.
   - Ranges `1H, 1D, 1M, 1Y, ALL`; default stays 1Y. `rangeLabels` gives times ("2:35 PM") for 1H/1D; readout "Past hour" / "Past day"; `tradeMarks` places a trade at the nearest point by time on intraday ranges.
   - Anything that read 6M (`SERIES_PERIODS`, stock `PERIODS`, `range-dates`) moves to the new list.

## Data and API changes
- Migration: `price_ticks` table (add-only).
- `period` accepts `1H` and `1D` on the three history routes; points may include `at`.
- No new env vars or services.

## Edge cases and failure modes
- Right after deploy there are no ticks: 1H/1D show "Not enough data yet" until 3 minutes of ticks exist.
- RPC slow or failing: that stock keeps its last price; the 5-minute sync and its fail-closed rules are unchanged.
- A pool price that fails the trust rules in the live loop is ignored (not written), so a pushed pool can't move the shown price between 5-minute checks.
- Worker down: a gap in ticks; the chart joins the points either side.
- Portfolio with nothing held in the window: a flat cash line.
- App in the background: no polling.

## Acceptance criteria
- [ ] A stock page left open updates its price within about 15 seconds of the pool moving.
- [ ] Stock, basket and portfolio charts show 1H, 1D, 1M, 1Y, ALL, with time labels on 1H/1D.
- [ ] The 1D portfolio line ends at the balance shown above it.
- [ ] A buy in the last hour shows a B on 1H at its time and the portfolio line steps up there.
- [ ] Ticks older than 2 days are deleted daily.

## Test plan
- Backend: live loop writes only trusted prices and skips overlapping runs; tick upsert idempotent per minute; intraday history for stock, basket (missing tick carried forward) and portfolio (holding bought mid-window); retention delete.
- App: `rangeLabels` times; `tradeMarks` on intraday points; ranges list.
- By hand: simulator against local backend, then the iPhone build against production.

## Rollout
1. Deploy API (runs migration), then worker; ticks start within a minute.
2. App update on the iPhone; TestFlight with the next EAS build.
3. Rollback: redeploy the previous worker (prices back to every 5 minutes); older apps ignore the new periods; the table can stay.

## Open questions
None.

## Result
Built (backend and app), committed, not deployed.
- Backend: `price_ticks` (migration `0038_price_ticks`); `catalog/live-prices.ts` runs every 15s from `worker.ts` (no overlap), pricing only stocks the app shows (buyable or in a basket, as `/stocks` does; local has 163, all listed tokens would be ~360); `catalog/price-ticks.ts` (marks, upsert per minute, fill-forward load, purge); purge runs with the 5-minute sync instead of a separate daily job. `/stocks/:ticker/history` now returns per-share prices (it returned token prices, so the chart's last value differed slightly from the price above it). `portfolio/intraday-history.ts` reads holdings from the ledger at each point. Trade marks carry `at` (the day's latest trade per side).
- App: `lib/chart-ranges.ts` (ranges, 15s refresh, "Past hour"/"Past day"); stocks and portfolio queries refresh every 15s while the app is open (whole app, not per screen); 1H/1D labels come from each point's own time, so a range that started late still reads right; `formatPct` rounds before signing (no "−0.00%").
- Tests: `test/intraday.test.ts` (7), range label tests; 283 backend and 101 app tests pass.
- Checked in the simulator against local backend: 1H on a stock and the portfolio, header price moving on its own, chart end matching the header.
- Follow-up: none required. Note the 1H portfolio line auto-scales, so a 30-cent move on a $1,600 balance looks large.
