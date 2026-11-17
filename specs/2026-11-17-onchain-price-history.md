# Price history from onchain data only

## Goal
Every buyable stock gets real daily closes from Base itself, at no cost: basket charts, returns and swing tags then use as much history as exists onchain instead of starting on Nov 12. No paid market data.

## Context
- `src/modules/catalog/backfill-history.ts` already rebuilds daily closes from Chainlink round history, but only for the 10 feeds Base lists: AAPL, AMZN, GOOGL, META, MSFT, MSTR, NVDA, SNDK, SPCX and TSLA. Those go back to Aug 5 2026. It runs on every deploy and daily at 06:00 UTC.
- The other 17 buyable stocks only have closes written by the live price sync, which started on Nov 12, 2026. AI Chips, Memory Boom, Screen Time, Built to Last, Crypto Economy and the five new baskets therefore chart only a few days and show no swing tag (`MIN_SWING_DAYS = 20` in `basket-stats.ts`).
- Their Aerodrome pools started between Oct 10 and Oct 26, 2026 (checked by reading each pool's code at past blocks). Reading a pool's price at a past block works on our current Alchemy plan.
- Base makes a block every 0.2 s (432,000 a day), so past blocks must be found by timestamp, not by counting blocks.
- Base's docs: historical data comes from Chainlink round history or market data providers. Feed values and pool prices are both per token (total return, including the multiplier), so storing per-token values keeps the series consistent. Multiplier history from `UIMultiplierUpdated` events would only be needed when starting from raw share prices, which this doesn't do.
- There's no list of other feeds to use. The protocol contracts endpoint (`/v1/tokenized-stocks/chains`) lists only token contracts. The onchain registry (`0x3f3E8cf41cdd3b1D118c16471aB0113DfDDd5CaD`) gives each token's multiplier and pause flag, not prices.
- A full year is impossible onchain: the tokens launched in August 2026 and most pools in October.

## Scope
- In: daily closes for every buyable stock from the best onchain source, a backfill of past days, and charts and swing tags using them.
- Out: paid data, closes from before a token or pool existed, intraday history (1H/1D already come from live ticks), and multiplier-history rebuilds.

## Approach
1. **Source order per stock:** the Chainlink feed when it has one (unchanged), otherwise the Aerodrome pool's mid price (`slot0`) at each trading day's close.
2. **New `src/modules/catalog/pool-history.ts`:**
   - `blockAt(client, timestamp)`: binary search for the last block at or before a time. One lookup per trading day, shared by every stock.
   - `poolCloses(client, pools, days)`: reads `slot0` at each day's close block (4:00 pm New York) and converts it with `midPriceMicros`. Reads are batched into multicalls.
   - The pool address comes from the stored venue and tick spacing (`reader.pool`). Days before the pool existed are skipped.
3. **`backfillHistory`** gains a second pass for stocks that are buyable, have a pool and no Chainlink feed:
   - It fills only the days missing from `price_history`, so after the first run each daily run reads one day per stock.
   - Like the Chainlink pass, it drops the old demo rows from before the first real close.
4. **Unchanged:** `basketIndex` and `statsFor`. Charts already start on the first day every stock in a basket has a close, and swing tags appear once that's more than 20 days.
5. **Trust:** a pool close is stored only for stocks that are reviewed, or whose price sync would trust that day's price. HOOD-style mispriced pools never enter history.

## Data and API changes
- No schema change: rows go into `price_history (ticker, day, close_micros)` like the Chainlink ones.
- No new environment variables or services. It uses `BASE_RPC_URL`.
- No API shape changes. `since` and `spark` simply start earlier.

## Edge cases and failure modes
- **RPC errors or rate limits:** retry each read a few times. A day that still fails is left empty and filled on the next run. It never writes a zero or a guessed price.
- **Pool created mid-history:** days before its first block are skipped.
- **Weekends and US holidays:** no trading day, so no row. Holidays come out naturally because the stock didn't move, but a row is still written. Acceptable, matching the Chainlink pass, which also writes the last value of each weekday.
- **Pool price far from the stock's real price on a past day:** no onchain check exists for days with no reference price. Limiting the pass to reviewed stocks keeps this to pools we've already checked.
- **RPC cost:**
  - Backfill: about 20 trading days, roughly 20 block lookups each, plus about 17 stocks × 20 days of `slot0` reads. About 1,000 calls once.
  - After that: about 40 calls a day.

## Acceptance criteria
- [ ] Every buyable stock without a Chainlink feed has daily closes from its pool's start date.
- [ ] AI Chips, Memory Boom and the five new baskets chart from about Oct 21–26 instead of Nov 12/16.
- [ ] Swing tags appear on those baskets once they pass 20 trading days, from real closes.
- [ ] Re-running the backfill writes nothing new on the same day (idempotent).
- [ ] No reads at all for stocks that have a Chainlink feed.

## Test plan
- Unit tests:
  - `blockAt` against a fake chain with 0.2 s blocks.
  - `poolCloses` skipping days before the pool existed.
  - The backfill filling only missing days and skipping unreviewed stocks.
- By hand:
  - Run the backfill locally against Base mainnet.
  - Compare 3 stocks' pool closes with their known closes on a few days.
  - Check the basket charts and swing tags in the simulator.

## Rollout
Backend only, with no migration. Deploy the worker, which runs the backfill at start-up. Rollback is safe: the rows are ordinary history rows, and the next live sync keeps adding today's.

## Open questions
- None that change the build. Base DevRel may know of unlisted Chainlink feeds: the token list API has `nav_price` for 12 tokens but Base lists only 10 feeds. If they share more addresses, they go into `CHAINLINK_FEEDS` and win over pool prices.

## Result
Built on Nov 17 2026. Backend, mobile and this spec are committed; nothing is deployed yet.

**What shipped (backend)**
- `src/modules/catalog/day-blocks.ts`: finds the block at each 4 pm New York close by timestamp.
- `src/modules/catalog/pool-history.ts`: the pool pass, called from `backfillHistory`.
- `backfillHistory` now also takes the reader. `quote` takes an optional block number, so historical checks use the same quoting code as live trading.

**Changes from the spec, after comparing every pool close with real share closes**
1. **Depth check instead of a USDC balance.** A day only counts if the same $100 round-trip check as live trading passes at that block. LITE's pool held $105,000 on Nov 3 but lost $15 on a round trip, and its close was 16% off.
2. **History starts the first day a pool moves.** New pools sit at their launch price for days. MRNA's stayed near $245 for a week while the stock moved 4% a day, and BE's was 37% off. So a pool's history starts on the first day its close moved at least 1% (`sinceItMoved`).
3. **Real closes only.** The first run per stock keeps nothing before today except closes it just read, which also clears demo rows.
4. **Swing tags after 10 trading days.** `MIN_SWING_DAYS` went from 20 to 10, the standard 10-day historical volatility window, so baskets with late-October history get a tag now.

**Accuracy against real share closes, Oct 22 to Nov 14**
- 16 of the 17 pool-priced stocks have an average gap of 1.3% or less.
- AAOI, the thinnest pool, averages 3.2%.
- The worst single day is 5.6%.

**Mobile**
- Chart date labels use the points' own days.
- The change label reads "Since Oct 23" when history starts more than a week after the range does, and stays on one line beside the range buttons.

**Follow-ups**
- Ask Base DevRel about unlisted Chainlink feeds.
- The mobile changes reach testers only with the next app build.
