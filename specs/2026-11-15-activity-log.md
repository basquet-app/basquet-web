# Save everything that happens, for debugging

## Goal

When something goes wrong for a user, we can open one timeline and see exactly what they did, what the backend answered, and what the worker did afterwards, without reading server logs.

## Context

What's saved today (`basquet-backend`, on `main`, deployed):

- **Outcomes, not history.** `orders` (with `order_legs`, `failure_reason`), `gifts`, `withdrawals`, `recurring_buys` (`last_error`), `ledger_entries`, `notifications`, `chain_executions`, `posts`, `follows`, `reactions`. Each row shows its current state, not how it got there (an order doesn't record when it went created → submitted → filled, or how many times the worker retried).
- **Not saved at all:** API requests (who called what, the status, the error code), refusals (a buy refused as `insufficient_funds` leaves no trace), background job runs, calls to outside services (Claude for Ask, Resend, Expo push, Privy), sign-ins, profile and settings changes, Ask questions.
- **Where that lives now:** pino JSON logs on Railway (`src/logger.ts`, with a `requestId` per request), which expire and can't be searched by user; Sentry for crashes; PostHog for 8 product events (`analytics.capture`).

Constraints: money tables stay the source of truth (the log never moves money); nothing secret is stored; files under 150 lines; logging must never fail or slow a request.

## Scope

- In: three append-only tables, written by the API and the worker, plus an admin-only way to read them.
- Out: replaying actions from the log; client-side tap/screen tracking (PostHog does that); a log viewer UI in the apps.

## Approach

1. **`request_log`**: one row per API request, written in a Fastify `onResponse` hook (`src/http/request-log.ts`).
   Columns: `id`, `at`, `request_id`, `user_id` (nullable), `method`, `route` (the pattern, e.g. `/gifts/:code/claim`, never the raw URL), `status`, `error_code` (from our error body), `duration_ms`, `country`, `client` (app, web, other, with version from the user agent), `idempotency_key`.
   Health checks and `GET /avatars/:userId` are skipped.
2. **`events`**: one row per thing that happened, written by a small `record(db, event)` helper (`src/modules/events/record.ts`) called next to the existing writes, inside the same transaction where there is one.
   Columns: `id`, `at`, `user_id`, `kind`, `subject_type`, `subject_id`, `request_id`, `source` (`api`, `worker`, `job`), `data` (jsonb, small).
   Kinds, first pass:
   - `order.placed`, `order.refused` (with the code), `order.submitted`, `order.sold`, `order.filled`, `order.failed`, `order.retried`
   - `gift.sent`, `gift.claimed`, `gift.cancelled`, `gift.returned`, `gift.emailed`, `gift.claim_refused`
   - `withdrawal.requested`, `withdrawal.sent`, `withdrawal.failed`
   - `deposit.credited`
   - `recurring.created`, `recurring.changed`, `recurring.ran`, `recurring.skipped`
   - `basket.created`, `basket.copied`, `basket.weights_changed`
   - `account.created`, `account.profile_changed`, `account.eligibility_set`, `account.deleted`
   - `social.posted`, `social.followed`, `social.reacted`, `social.blocked`, `social.reported`
   - `ask.asked` (the question length and whether it answered, not the text)
   - `external.failed` (Claude, Resend, Expo, Privy: which one and the error)
3. **`job_runs`**: one row per background job run, written by the `reported` wrapper in `src/jobs/register-jobs.ts`.
   Columns: `id`, `queue`, `started_at`, `finished_at`, `ok`, `error`, `result` (jsonb, e.g. `{ sent: 3 }`).
   The every-minute and every-2-minute jobs only save a row when they did something or failed, so the table isn't mostly empty runs.
4. **Reading it** (admin only, behind the existing `requireAdmin`):
   - `GET /admin/users/:handle/timeline?before=` returns that person's `events` and `request_log` rows merged by time, newest first, 100 a page.
   - `GET /admin/requests/:requestId` returns the request row and every event with that `request_id`.
   - `GET /admin/jobs?queue=&failed=` returns recent job runs.
   - `npm run timeline -- --handle <handle>` prints the same timeline in a terminal.
5. **Follow one action end to end:** the API passes its `request_id` into the queued job, so the worker's `order.submitted` / `order.filled` rows carry the id of the request that placed the order.
6. **Cleanup:** a daily job deletes `request_log` rows older than 30 days and `job_runs` older than 30 days. `events` are kept.

Reuse: `requestId` (`src/logger.ts`), `scrubUrl`, `withTransaction`, `currentUser`, `requireAdmin`, the `reported` job wrapper, `locate` for country.

## Data and API changes

- Migration `0036`: tables `request_log`, `events`, `job_runs`, with indexes on `(user_id, at desc)`, `(request_id)`, `(kind, at desc)`, `(queue, started_at desc)`.
- Three admin routes above. No change to any existing route's response.
- No new env vars or services.

## Edge cases and failure modes

- **Logging fails** (database blip): the request still succeeds; the failure goes to pino and Sentry. `request_log` is written after the response is sent.
- **An action rolls back:** its `events` row was in the same transaction, so it rolls back too. Refusals are recorded outside the failed transaction, so they are kept.
- **Worker retries:** each attempt adds `order.retried`; the final state is still one `order.filled` or `order.failed`.
- **Deleted accounts:** `user_id` stays on the rows (the law already requires keeping trade records); `account.deleted` marks the point.
- **Volume:** one row per request. At today's traffic this is small; the 30-day cleanup bounds it.

## Invariants

- The log is write-only from the app's point of view: nothing reads it to decide anything about money.
- Never stored: auth tokens, gift codes, raw URLs, request or response bodies, Ask question text, email addresses, wallet private data, IP addresses. `data` holds ids, amounts, statuses and error codes only.
- A logging failure never changes a request's result.

## Acceptance criteria

- [x] Every API request (except health and avatars) leaves a `request_log` row with user, route pattern, status, error code and duration.
- [x] A refused buy (`insufficient_funds`) shows in the user's timeline with its code.
- [x] One order shows placed → submitted → filled (or failed) with times, linked by `request_id`.
- [x] Gifts, withdrawals, deposits, recurring runs, basket and account changes each leave an event.
- [x] A failed job run shows in `GET /admin/jobs?failed=true` with its error.
- [x] `npm run timeline -- --handle niabuilds` prints a readable timeline.
- [x] No token, gift code, email or raw URL appears in any of the three tables (a test asserts this).
- [x] With the log tables made unwritable in a test, requests still succeed.

## Test plan

- Unit: `record` helper, route-pattern capture, the redaction test.
- Integration: place, refuse and fill an order and read the timeline; a gift's life; a failing job; admin routes refuse non-admins.
- By hand: run a buy, a refused buy and a gift from the simulator, then read the timeline with the CLI.

## Rollout

Backend only, API and worker together. Migration `0036` runs in the pre-deploy step. The log starts empty (no backfill; existing tables already hold past outcomes). Rollback is a redeploy of the previous image; the tables can stay.

## Open questions

1. **How long to keep request rows?** Proposed 30 days for `request_log` and `job_runs`, and forever for `events`.
2. **Ask questions:** proposed to store only that a question was asked, not its text. Storing the text would help debug Ask but is the user's private writing.

## Result

Built in `basquet-backend` (migration `0036_activity_log`), with the proposed defaults: 30 days for request rows and job runs, events kept, and Ask stores only that a question was asked.

- `request_log`, `events`, `job_runs` tables (`src/db/schema/log.ts`).
- `src/http/request-log.ts` saves one row per request after the response goes out.
- `src/modules/events/record.ts` writes events behind a savepoint, so a logging failure can't abort the action's transaction.
- Events are recorded in the repo functions every write already goes through (orders, gifts, withdrawals, deposits, recurring buys, baskets, accounts, posts, follows, reactions, blocks, reports) and in Ask.
- A request's id travels with the queued job (`src/lib/context.ts`, `src/jobs/queue.ts`, `src/jobs/tracked.ts`), so the worker's rows carry it.
- Admin routes `GET /admin/users/:handle/timeline`, `/admin/requests/:requestId`, `/admin/jobs`, and `npm run timeline -- --handle <handle>` (or `--request <id>`).
- 8 new tests in `test/activity-log.test.ts`; all 260 backend tests pass.

Checked by hand on the local stack: a refused buy showed as `POST /orders → 422 insufficient_funds`, and a real buy showed `order.placed` (api), `order.submitted` and `order.filled` (worker), all with the same request id.

Changed from the spec:

- **Refusals** are not separate `order.refused` / `gift.claim_refused` events. The request row already holds the user, route and error code, and the timeline merges request rows in, so a second row would say the same thing.
- **`request_log` has no `idempotency_key` column and `client` has no version.** The key adds nothing the request id doesn't, and the apps don't send a version header yet.
- **`job_runs` has no `result` column.** Handlers log their counts but don't return them; the row says whether the run worked and its error.
- **`external.failed` is recorded for Ask (Claude) only.** Email and push failures surface as failed job runs.
- **Cleanup** runs inside the existing daily purge job, not a new one.
- Extra kinds added while building: `gift.received`, `gift.reminded`, `social.unfollowed`.

Follow-ups: a version header from the apps; a timeline view in the admin page.
