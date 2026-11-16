# Recurring buys you can set up, edit and stop

## Goal
Let people set up a recurring buy on any basket without buying right now, choose how often and on which day, and later change or stop it. Today the only way in is the Buy screen, which always buys immediately, runs only on Mondays or the 1st, and can only be paused.

## Context
- Backend: `basquet-backend/src/modules/recurring/`
  - `recurring.routes.ts`: `POST /recurring` (basketId, amount, cadence `weekly|monthly`), `GET /recurring`, `PATCH /recurring/:id` (status `active|paused`, amount), `DELETE /recurring/:id` (sets `cancelled`; not used by the app yet).
  - `next-run.ts`: weekly = next Monday 14:30 UTC, monthly = next 1st 14:30 UTC.
  - `run-due.ts`: every 15 minutes, one buy per due slot (idempotency key `recurring:<id>:<nextRunAt>`); not enough cash skips the slot and notifies; missed slots are skipped, not caught up.
  - `low-balance.ts` (shipped today): a warning 24 hours before a run the cash won't cover.
  - Schema `db/schema/recurring.ts`: `cadence` enum (`weekly`, `monthly`), `recurring_status` enum, `recurring_buys` (amount, cadence, status, next_run_at, buys, last_error).
- App: `basquet-mobile/src/`
  - Buy screen `features/trading/OrderForm.tsx` + `useOrder.ts`: One time / Weekly / Monthly; choosing Weekly or Monthly places a buy now, then `POST /recurring`.
  - `features/portfolio/RecurringBuys.tsx`: list on Portfolio with Pause/Resume only. The empty state says "Pause or stop any time", but there is no Stop.
  - `constants/frequencies.ts`, `services/orders.ts` (`useStartRecurring`, `useSetRecurringPaused`).
- Reference: smallcase SIPs offer weekly, fortnightly, monthly and quarterly, a chosen start date, Start SIP on a smallcase you already own, Edit SIP and End SIP; a short balance skips that instalment.
- Deadline: Stocks Maxxing submission Dec 5. App changes reach phones only with a new build.

## Scope
- In:
  - "Set up recurring buy" from a basket page, with no buy at setup.
  - Frequencies: weekly, every 2 weeks, monthly, every 3 months.
  - Choosing the day: a weekday for weekly and every 2 weeks; a day of the month (1 to 28) for monthly and every 3 months; and the first run date.
  - Editing a recurring buy: amount, frequency, day.
  - Stopping a recurring buy (with a confirm), plus the existing Pause/Resume.
  - The Buy screen keeps "buy now and repeat", but also uses the new day choice.
- Out:
  - Skipping a single run (can come later; Pause covers it for now).
  - Paying by card or bank debit (runs stay on the Basquet balance).
  - Changing the run time (stays 14:30 UTC).
  - The web app.

## Approach
1. Backend schedule rules (`next-run.ts`): `nextRun(cadence, anchorDay, from)`.
   - `weekly` / `fortnightly`: `anchorDay` 0 to 6 (Sunday to Saturday); fortnightly steps 14 days from the previous run.
   - `monthly` / `quarterly`: `anchorDay` 1 to 28 (so every month has the day); quarterly steps 3 months.
   - Existing rows keep their behaviour: anchor 1 (Monday) for weekly, 1 for monthly.
2. Schema + migration `0038_recurring_schedule.sql`: add `fortnightly` and `quarterly` to the `cadence` enum; add `anchor_day smallint not null default 1`.
3. Routes (`recurring.routes.ts`):
   - `POST /recurring`: accepts `cadence` (4 values), `anchorDay`, optional `startOn` (a date, today or later, at most 3 months out). `nextRunAt` = the first slot on or after `startOn` (or after now). Never places an order.
   - `PATCH /recurring/:id`: also accepts `cadence` and `anchorDay`; any schedule change recomputes `nextRunAt` from now. Never places an order.
   - `DELETE /recurring/:id`: unchanged (cancel).
   - `GET` DTO adds `anchorDay`.
4. App, new sheet `features/recurring/RecurringSheet.tsx` (reused for set up and edit): amount (presets + field, basket minimum to $10,000), frequency (4 options), day picker, first run date shown as "First buy Mon, Nov 23". Set up: "Start recurring buy". Edit: "Save", plus "Stop recurring buy" (confirm dialog) and Pause/Resume.
5. App entry points:
   - Only on a basket you own: the "Your holding" card and the ⋯ menu show "Set up recurring buy" (or "Edit recurring buy" when one exists), which opens the sheet. Not shown on baskets you don't own, or signed out.
   - Portfolio → Recurring buys: tapping a row opens the edit sheet (today it opens the basket); New keeps going to Baskets.
   - Buy screen: the Weekly/Monthly choice gains the day picker and the two new frequencies; it still buys now and starts the schedule.
6. Copy: the empty state keeps "Pause or stop any time" (now true). Notices unchanged.
7. Reuse: `SegmentedControl`, `TextField`, `GlassMenu`/sheet pattern from `BasketShareMenu`, `useSetOnMe`-style optimistic updates, `formatUsdShort`, `IconChip`.

## Data and API changes
- Migration: `cadence` enum + `fortnightly`, `quarterly`; `recurring_buys.anchor_day smallint not null default 1`.
- `POST /recurring` body: `{ basketId, amount, cadence: "weekly"|"fortnightly"|"monthly"|"quarterly", anchorDay?, startOn? }` → `201 { recurring }`.
- `PATCH /recurring/:id` body: any of `{ status, amount, cadence, anchorDay }` → `{ recurring }`.
- DTO: `{ id, basketId, amount, cadence, anchorDay, status, nextRunAt, buys, lastError }`.
- No new env vars or services.

## Edge cases and failure modes
- `anchorDay` out of range for the cadence → 400.
- `startOn` in the past or more than 3 months out → 400.
- Editing a schedule a few minutes before its run: the new `nextRunAt` is computed from now, so the old slot never runs; the idempotency key changes with `nextRunAt`.
- A run already in progress when someone edits or stops: the order already placed stands; the next slot follows the new schedule.
- Double tap on Start: `findJustStarted` already returns the same schedule within 10 minutes.
- A second schedule on the same basket: refused; the app opens the existing one (see Decisions).
- Setting up on a basket you don't hold: refused unless it comes with a buy from the Buy screen (see Decisions).
- Selling all of a basket that has a recurring buy: the schedule stays (it keeps buying the basket); the sell success screen says so with a link to stop it.
- Not enough cash: unchanged (warning a day before, skipped run with a notice).
- Signed out or trading not approved: the sheet asks to sign in, or shows Turn on trading, before saving.

## Invariants
- Setting up, editing, pausing, resuming or stopping a recurring buy never places an order by itself.
- At most one buy per schedule per slot (unchanged idempotency key).
- A stopped schedule never runs again; it can't be edited or resumed.
- Every run's amount stays between the basket minimum and $10,000.
- Resuming or changing a schedule never catches up missed slots.

## Acceptance criteria
- [ ] From a basket page I can set up a weekly buy starting next Tuesday, and nothing is bought now.
- [ ] Fortnightly and every-3-months schedules run on the right dates (unit tests on `nextRun`).
- [ ] I can change amount, frequency and day; the next run date updates and nothing is bought.
- [ ] I can stop a recurring buy; it disappears from the list and never runs.
- [ ] The Buy screen's "buy now and repeat" still works with the new options.
- [ ] Existing schedules keep running on Mondays and the 1st.

## Test plan
- Backend unit tests: `nextRun` for all four cadences, anchors, month ends, year rollover; routes for create without a buy, edit recomputing `nextRunAt`, invalid anchors and dates, stop; `run-due` with the new cadences.
- App tests: the sheet builds the right request; Stop asks for confirmation; Portfolio row opens the sheet.
- Simulator: set up, edit, pause, resume and stop against the local backend; run the worker and force a due slot.
- iPhone (local build) against production with a small amount.

## Rollout
1. Backend: migration (enum values are additive), routes, tests; deploy API, then worker.
2. App: sheet and entry points; local build to the phone; then an EAS build when you approve one.
3. Rollback: the app keeps working with the old backend fields; the new enum values stay unused.

## Decisions (answered Nov 16)
1. One recurring buy per basket per person. `POST /recurring` refuses a second active or paused one on the same basket (409 `recurring_exists`, with its id); in the app, "Set up recurring buy" on a basket that has one opens it to edit instead. Enforced by a partial unique index on `(user_id, basket_id)` where status is not `cancelled` (in migration 0038), after checking production has no duplicates.
2. A recurring buy can only be set on a basket you own, or on the Buy screen while buying it. `POST /recurring` without a buy in the same request refuses a basket you don't hold (422 `not_held`); the Buy screen's "buy now and repeat" keeps working. So "Set up recurring buy" appears only on baskets you own (the "Your holding" card and the ⋯ menu), and no "Also buy now" switch is needed.

## Result
(Filled in after building.)
