# Web catches up with the app (everything but onramps)

## Goal
Everything the iOS app lets you do or see, the web app does too, in the web's own minimal style. Leave out the card and Apple Pay onramp.

## Context
- **How this list was made:** a code comparison on 2026-11-23 of `basquet-mobile` (main, `3812dff`) and `basquet-web` (main, `a7ad8e5`). Both are pushed.
- **Style:** the web keeps its look. The Figma mobile frames are for the native app only. Gaps are about features, the data shown, states and flows.
- **Backend:** every endpoint these features need already exists and is deployed or pushed:
  - `/orders/:id` with `legs`, `fee` and `updatedAt`
  - `/withdrawals/:id`
  - `/activity` with `source` and `creator_fee`
  - report and block: `/posts/:id/report`, `/users/:h/report`, `/users/:h/block`, `/me/blocked`
  - `/feed?scope=following`
  - `/me/wallet/refresh`
  - Exception: the creator fee fields need the backend deploy that's still pending.
- **Already matching** (checked, no work): live prices, chart ranges and trade marks on held baskets, the rebalance-needed card, copy and share basket, Ask saved chats, sending gifts and gift history, withdraw, recurring buys, settings, search, learn, notifications, eligibility, Turn on trading, holders, and the stock and leaderboard pages.
- **Constraints:**
  - Tailwind only, files under 150 lines.
  - Dec 5 submission.
  - Each batch ships on its own.

## Scope
**In:** batches 1–4 below.

**Out:**
- Card and Apple Pay onramps.
- Intro slides: the web has the landing page.
- Push delivery and haptics: native only.
- Learn lesson id renames: links already work.

## Batches
Each batch is one commit, checked in the browser at 375 and 1280 widths.

### Batch 1: Activity (L)
The app's newest work, and where the web is furthest behind.

1. **Types** (`api/types.ts`, `api/social-mappers.ts`):
   - `OrderDto` gains `legs`, `fee`, `updatedAt` and `txHash`.
   - `ActivityItem` gains `kind`, `createdAt`, a numeric `amount`, `incoming`, `pending`, `failed`, `source`, `txHash` and `href`.
   - `creator_fee` gets a sparkle icon and a `+`.
2. **New `lib/activity-groups.ts`:** a copy of mobile's `groupByDay`, `FILTERS` and `matchesFilter`, with its tests.
3. **`/activity` page:**
   - Filter chips (All, Buys, Sells, Gifts, Deposits, Withdrawals).
   - Rows grouped by day (Today, Yesterday, "Nov 18").
   - Clock times, `+` on money in, amber for pending and red for failed.
   - "No gifts yet" when a filter is empty.
   - Gift rows open `/gifts`. Order, withdrawal, deposit and fee rows open their detail.
   - This applies to both `ActivityPanel` (phone) and `ActivityTable` (desktop).
4. **New `/activity/[id]` page** (`features/activity/*`):
   - **Order:** Placed, Filled, Reason, Paid from or to Cash, Network fee, Creator fee and who got it, and Total. Then each stock with its shares, average price and dollars. A rebalance shows Sold and Bought separately. Then a copyable Order ID, Buy again, and View on Basescan.
   - **Withdrawal:** To (copy), status, reason, They receive, Transaction.
   - **Deposit:** From (Card or Wallet), Received, Amount, Transaction.
   - **Creator fee:** From (basket), Received, Amount, Transaction.
   - **States:** a pending order or withdrawal refreshes every 1.5s for about a minute. Not found and Try again are handled.

### Batch 2: Your money on the basket page and trading (M)
5. **Holding card on the basket page:** "Your holding $X · Gain $Y (Z%)". `getPortfolio` keeps `cost`.
6. **Buy form:** the "Your $X buys" split by stock, with the creator fee row, plus "Next buy {date}. Pause or cancel any time." for recurring buys. This replaces the one-line fee note.
7. **Sell part of one stock:** an amount field with quick picks and Max (that stock's share of your holding), instead of all-only.
8. **Trade marks after selling out:** basket, stock and portfolio charts read `tradeHistory`, like the app.
9. **Rebalance:**
   - A trade preview ("About $X moves between stocks", plus what each stock sells or buys).
   - Hide "Rebalance needed" when no trade would clear the $1 minimum.
   - `on_target` reads as "Already close enough, nothing traded".
   - The maker's update names the stock that moved most, with their note.
10. **After a buy, Share** posts the trade and shares `/p/:id`, which unfurls as the "@you bought…" card, instead of the basket link.

### Batch 3: People and safety (M)
11. **Report a post and report a profile; block and unblock with a confirm step.** Blocking hides each other's posts and unfollows both ways. This adds a ⋯ menu on posts and profiles. App Store review expects reporting and blocking wherever users post, and the web should match.
12. **Person page:**
    - The X handle linking to x.com.
    - A following count.
    - Share profile and Share to X.
13. **Photos:** people in search results and the maker on the basket hero show their photo instead of initials.
14. **Feed:** the Following tab asks the server (`scope=following`) instead of filtering the first page in the browser.

### Batch 4: Gifts, wallet, builder, small extras (M)
15. **Gift claim page states:**
    - Your own gift: "Waiting for someone to claim it".
    - "This gift is for @x".
    - Still settling after a claim.
    - Turn on trading first.
    - What the gift buys, stock by stock.
16. **Deposit (wallet address only):**
    - Check `/me/wallet/refresh` every 30s while open, so arriving USDC shows.
    - Show the full address on one line, Token and Network, and Share.
17. **Withdraw:** your last 3 addresses, tap to fill; a Paste button.
18. **Build basket:**
    - `basket_exists` offers "Open {name}" or "Change weights".
    - A success screen with the share card.
19. **Small extras:**
    - A master push switch.
    - A "Start with $5" card on Home when you own nothing.
    - A gifts summary with Sent and Received totals.

## Edge cases
- **Activity detail opened for an id that isn't yours:** "Couldn't find this".
- **Offline:** Try again.
- **Activity rows from older backends** (no `source` or `kind`): they fall back to today's row text.
- **Blocking someone you follow:** unfollows both ways (backend rule).
- **Creator fee rows before the backend deploy:** they don't appear. Nothing breaks.

## Acceptance criteria
- [ ] Each batch's items work in the browser at 375 and 1280 widths, in Safari.
- [ ] Typecheck, lint, vitest and `next build` pass after each batch. No file is over 150 lines.
- [ ] No onramp code is touched.

## Test plan
- **Vitest:** activity grouping and filters, activity mappers, the detail view states, the rebalance preview, and gift claim states.
- **By hand:** a local backend (simulated executor) with seed users, going through each batch's flows on the web preview.

## Rollout
- Each batch is committed and pushed on its own, after the browser check.
- The web deploys from main.
- Creator fee display waits for the backend deploy and `CREATOR_FEE_BPS`.

## Open questions
1. Build all four batches in order before Dec 5? My estimate is about 2–3 days in total; batch 1 is about half a day.

## Result
**Batch 1 (Activity): built.** Types and mapper (`kind`, numeric `amount`, `incoming`, `pending`, `failed`, `source`, `txHash`, `href`; `creator_fee` with the sparkle and a +), `lib/activity-groups.ts` with tests, the filtered, day-grouped `/activity` list in `ActivityPanel` (phones) and `ActivityTable` (desktop), and `/activity/[id]` for orders, withdrawals, deposits and creator fees, with 1.5 s polling (40 times), not found, Try again, copy buttons, Buy again (opens the web's buy modal) and View on Basescan. Checked in the browser at 375 and 1280, signed in as a seed user (dev auth cookie) against the local backend.

Differences from the app:
- Day labels and clock times render in UTC on the server and the first browser paint, then switch to the viewer's time zone once the page hydrates, so they never mismatch.
- Network fee reads "Gas-free" (the web's existing wording) instead of "$0.00 · paid by Basquet".
- Portfolio's short list now uses the same rows: "Today, 2:14 PM", the amount on the right, and a link to the detail instead of Basescan. The desktop table keeps its View transaction column.
- The detail loads on the server. Only the polling while pending runs in the browser, and it needs the Privy session.
- The local seed data had no creator fee rows and no deposits with a source or transaction, so those parts are covered by tests only.

**Batch 2 (Your money on the basket page and trading): built.**
- **Holding card:** "Your holding" and "Your gain" or "Your loss" (`HoldingSummary`). `getPortfolio` now keeps `cost` and `tradeHistory`.
- **Buy form:** the "Your $X buys" split by stock (`OrderSplit`), with a Creator fee row in place of the one-line note, plus "Next buy {date}. Pause or cancel any time." (`lib/next-run.ts`). This is in both the buy panel and the buy modal.
- **Sell one stock:** the Sell button on each stock opens an amount sheet. It has quick picks under what you hold, and Max, which is the stock's target-weight share of your holding, rounded down to the cent and sent as `all`. The sell then uses the normal processing and Sold screens.
- **Trade marks:** the basket, stock and portfolio charts read `tradeHistory`, so B and S stay after you sell out.
- **Rebalance:**
  - Each stock shows "Sell $X" or "Buy $X", with "About $X moves between stocks" underneath (`lib/rebalance-preview.ts`).
  - The drift card hides when no swap clears $1.
  - `on_target` reads "Already close enough, nothing traded".
  - The success toast says what traded.
  - The maker's update card names the stock that moved most, after their note.
- **Share after a trade:** posts the trade, or fills in the post made when it filled, then opens X with `/p/:id`. If that fails, it falls back to the basket link.

Checked in the browser at 375 and 1280 against the local backend (simulated executor), signed in as seed users with the dev cookie:
- the holding card and chart marks
- the split with the fee row: coffee-and-code as @leowatches, since @niabuilds has a wallet
- the weekly and monthly next-buy dates
- a $5 buy, then Share, which produced `/p/:id` with the "@leowatches bought…" card
- selling $1 of MSFT and $25 of NVDA
- B and S marks after selling out
- the drift card hidden at 16% drift on a $4 holding
- the rebalance preview, and a real rebalance

Client writes need a Privy token, which this local setup has none of. For the check only, the browser's token getter read the dev cookie, and that change was reverted.

Differences from the app:
- Split rows show the ticker and weight, without a share estimate. The web has no client-side stock names or prices until the price stream sends them.
- The rebalance preview stays in the web's dialog, not a separate screen.

Found, not fixed (backend): a buy is refused with "The creator fee changed" when the maker has no wallet. The basket card hides the fee, so the web sends 0, but `creatorFeeFor` checks the shown rate before it checks the maker's wallet. This hits chip-kings by @rohanbuys locally, and the app hits it too.

**Batch 3 (People and safety): built.**
- **Report and block:** a ⋯ menu on every post that isn't yours (`PostOptions`: Report post, Block @x) and on every profile (`ProfileOptions`: Share profile, Share to X, then on someone else's Report profile and Block or Unblock). The shared ⋯ menu is `OptionsMenu`. Block asks first (`BlockDialog`), then `PUT /users/:handle/block`, drops the follow on the page and reloads it, so their posts go. Blocking from a profile then opens the feed, like the app. Unblock needs no confirm. Guests are asked to sign in. Calls are in `services/client/moderation.ts`. The profile reads `/me/blocked` on the server to choose Block or Unblock.
- **Person page:** the X handle as a pill linking to x.com in a new tab, and a Following count beside Followers.
- **Photos:** people in search results and the maker on the basket hero use their photo, falling back to initials.
- **Feed:** Following asks `/feed?scope=following` each time the tab opens, and again when who you follow changes (`useFollowingFeed`). It shows skeletons while loading and Try again if the request fails. It no longer includes your own posts, which matches the server and the app.

Checked in the browser at 1280 and 375 against the local backend, signed in as @niabuilds with the dev cookie. The browser token getter read the cookie for the check only, and that change was reverted. Checked:
- the X pill and the following count on @leowatches
- reporting a profile and a post (toasts)
- blocking @leowatches from a post: the confirm, his posts and face gone from the feed, and the follow dropped
- Unblock on his profile at 375
- the Following tab's request and its posts
- search people and the basket hero maker

After the check, both seed follows between @niabuilds and @leowatches were restored. The test reports stay in the local database.

Differences from the app:
- The app opens post options by long press. The web uses a visible ⋯ on the post.
- Settings has no Blocked people list, because the app has none either.
- The local seed people have no uploaded photos, so search showed the name-based demo portraits. The real-photo path is covered by tests.

**Batch 4 (Gifts, wallet, builder, small extras): built.**
- **Gift claim page:** `claimState` (with tests) picks the state. The sender sees "This is your gift. It’s waiting for someone to claim it." Anyone else sees "This gift is for @x." (`GiftNotYours`). Neither gets a Claim button. A gift you can claim shows "Your $X buys" stock by stock (`OrderSplit`). If trading isn't on yet, Turn on trading shows under the card in place of Claim. After claiming, an unfilled order reads "It’s being added to your portfolio…", and a filled one reads "It’s in your portfolio now." (`GiftClaimedNext`). The page brings its own session, since it sits outside the app shell.
- **Deposit (USDC address only):** Token and Network tiles, the full address on one line (it shrinks to fit), and Share and Copy. While the dialog is open and the address shows, `/me/wallet/refresh` runs at once and then every 30 s, and the page refreshes when money is credited (`useWalletCheckWhileOpen`). The card tab and its code are unchanged; DepositFlow only passes `open` to the address.
- **Withdraw:** Paste (then Clear) in the address field (`AddressField`). Under it, the latest send to each of your last 3 addresses (`RecentAddresses`); tap one to fill it in. These are read only when Withdraw opens. The form moved to `WithdrawForm`.
- **Build basket:** `basket_exists` shows "This basket already exists", with "Open {name}" and "Change weights" (back to the weights step). `ApiError` now keeps the error's extra fields as `details`. After Create, a success screen shows the basket's own share card: the OG image, served at `/baskets/:id/card.png` like the gift card route, because the OG route's path has a build hash. It also has Copy link, Share to X and Open basket.
- **Small extras:** a master "Push notifications" switch at the top of the list, which saves `notifications.all`. A "Start with $5" card on Home (phone and desktop) while you own nothing: it uses the featured basket, opens Buy with $5, and signed out it says Sign in to start. Sent and Received totals with counts in the gifts banner (`GiftTotals`).

Checked in the browser at 375 and 1280 against the local backend, signed in with the dev cookie. The browser token getter read the cookie for the check only, and that change was reverted. Checked:
- the sender's own gift and "This gift is for @rohanbuys" (local gifts sent by @leowatches and @niabuilds)
- a claimable gift's split
- the deposit address panel, with the refresh at 0 s and 30 s
- tapping a recent withdraw address (no withdrawal sent)
- Memory Boom's MU/SNDK 50/50 offered as a duplicate, then 52/48 created as "Memory Twins" with its share card
- the master switch saving `all: false`, then turned back on
- the Start card as @basquet (owns nothing), opening Buy Moonshots at $5
- the gifts totals

Not checked in the browser:
- Claiming. The claim button needs a real Privy session, so the settling and filled states and Turn on trading are covered by tests only. Trading-on also never shows locally, because there's no signer.
- Paste. The browser pane denies clipboard access; a denied read leaves the field as it was. Paste is covered by tests.

Differences from the app:
- The success screen offers Copy link instead of Copy image. The web shows the OG card image rather than an in-app card, so it carries the basket's return line.
- Recent addresses are deduplicated by address, where the app lists the last 3 withdrawals.
- The address check runs only while the USDC address is showing, not on the card tab.
- Someone else's gift reads "From @x" with "This gift is for @y", where the app's title says "sent you".
- The sender's own gift card reads "From @you".

Left in the local database: one new test basket ("Memory Twins" by @niabuilds) and three pending gifts. Calling the dev token for @priyanair once created a handle-less local user.
