# Follow people and save baskets on web

## Goal

Web gets the same follow-people and save-basket behaviour as mobile: Follow on profiles and stranger posts, a Following feed that actually filters, a face strip, bookmark on the basket header, and a Saved tab on Baskets.

## Context

Mobile already ships this as a client-only mock (`basquet-mobile/src/services/follows.ts`, `bookmarks.ts`, `FollowButton`, `BookmarkButton`, `/people/[handle]`, Saved shelf). Web already has the store and an unused bookmark control:

- `src/lib/saved-set.ts` — localStorage set, stand-in until an API exists
- `src/hooks/useFollowing.ts` — unused
- `src/hooks/useBookmarks.ts` — unused
- `src/features/baskets/BookmarkButton.tsx` — written, never mounted

There is no Basquet backend. Both apps use dummy data and a hardcoded session (`ME` / `niabuilds`).

Constraints: Next.js App Router, Tailwind tokens only, one export per file, 150 lines max, reuse existing `Button`, `Avatar`, `useToast`, `EmptyState`.

## Scope

- In:
  - Follow / unfollow people (not baskets)
  - Person profile `/people/[handle]`
  - Follow on stranger posts
  - Following feed filter + face strip
  - Live Following tab on the leaderboard
  - Bookmark on basket detail header
  - Saved tab on Baskets
  - People links from posts, basket hero curator, leaderboard names
  - Align seed data with mobile (`sofiainvests` follow, Priya’s Fintech Rails post)
- Out:
  - Real API / auth gate
  - Follow baskets
  - Followers / following list pages
  - Bookmark on cards or explorer rows
  - `/collection/Saved` (Saved tab is the collection)
  - Friends holding / Friends moves (mobile-only, not in this slice)
  - Follow on your own profile

## Approach

Reuse the existing localStorage hooks. Port mobile copy and placement onto web’s current surfaces (tabbed Baskets explorer, not mobile shelves).

### 1. People lookups — `src/services/social.ts`

Add:

- `getPerson(handle)` — first match among post authors, `LEADERS`, and `src/data/people.ts` (so a leader with no posts still has a profile; mobile blanks those)
- `listPostsBy(handle)`
- `listPeopleByHandle(handles)` — people for the face strip, order preserved, missing handles dropped
- `listAllLeaders()` — full ranked table for the live Following tab (today `listFollowingLeaders` reads the static `FOLLOWING` seed)

Keep functions async, same as the rest of web services.

### 2. Seed — `src/data/people.ts`, `src/data/social.ts`

- Add `SOFIA` and `PRIYA` to `people.ts` (same as mobile)
- `FOLLOWING`: `["rohanbuys", "amabuilds", "leowatches", "sofiainvests"]`
- Add Priya’s post (mobile `p6`) so Everyone has a stranger to Follow

### 3. Follow button — `src/components/social/FollowButton.tsx` (new)

Client. Props: `person: Person`, `size?: "sm" | "md"`.

- `useFollowing().items.includes(person.handle)`
- Hide when `person.handle === useCurrentUser().handle`
- `variant={following ? "tertiary" : "primary"}`
- Label `Following` / `Follow`
- On click: `toggle(handle)` then toast `kind: "ok"`
  - Following: title `Following {firstName}`, description `Their trades will show in your Feed.`
  - Unfollow: title `Unfollowed {firstName}`, no description
- First name = `person.name.split(" ")[0]`
- No confirm, loading, or error

### 4. Person link — `src/components/social/PersonLink.tsx` (new)

`Link` to `/people/{handle}` wrapping children (avatar + name). Used anywhere a person is tappable. Do **not** use inside `BasketListRow` (the row is already an overlay link to the basket).

Wire into:

- `src/components/social/ThesisPost.tsx` — avatar + name
- `src/features/baskets/BasketHero.tsx` — curator avatar + “Made by @handle”
- `src/components/social/LeaderboardRow.tsx` — avatar + handle
- `src/features/leaderboard/GlobalRankingRow.tsx` — avatar + name

### 5. Person profile — `src/app/(app)/people/[handle]/page.tsx` + `src/features/people/PersonProfile.tsx`

Layout matches other detail pages: `TopBar` + phone `AppBar` with `BackButton`. Unknown handle → `notFound()`.

Profile (centered):

- Avatar `2xl`
- Name
- `@handle · {N} followers · {n} post(s)` — dummy `N = 40 + (hashString(handle) % 900)`
- `FollowButton` size `md`, `min-w-32`, hidden on your own profile

Then a **Posts** section of `ThesisPost`. Empty: `No posts yet.`

### 6. Posts — `src/components/social/ThesisPost.tsx`

Follow `sm` in the header, only when the author is not you and not already followed. After follow the button disappears; the profile still shows **Following**.

### 7. Feed — `src/features/feed/FeedTimeline.tsx` + `src/features/feed/FollowingStrip.tsx` (new)

- Following tab: `author.handle === me || following.includes(author.handle)`, then optional strip filter to one handle
- Empty Following (and strip filter): `No posts here yet. Follow people from Everyone.`
- Everyone: all posts. Top: all posts sorted by `totalReactions` (unchanged)
- Strip above the pills: avatars of `listPeopleByHandle(following)`, first name under face. Tap selects (lime ring); tap again clears; unselected faces dim. Strip does not navigate to profile (same as mobile)

`FeedTimeline` stays a client component and reads `useFollowing`.

### 8. Leaderboard — `src/features/leaderboard/RankingList.tsx`

Following tab filters `listAllLeaders()` with live `useFollowing()` (you + followed handles), not the static seed. Everyone tab unchanged.

### 9. Bookmark — mount existing `BookmarkButton`

- Phone: `BasketView` `AppBar` `right` = bookmark then `BasketShareMenu`
- Desktop: `BasketHero` next to share (`max-lg:hidden` group)
- Existing toasts and filled-lime icon stay
- Not on cards, explorer rows, or share menu

### 10. Saved tab — `src/features/baskets/filter-baskets.ts`, `BasketExplorer.tsx`

`BASKET_TABS = ["All", "Saved", "Curated", "Trending", "Community", "Yours"]`.

`filterBaskets` takes `savedIds: string[]`. Saved → `baskets.filter((b) => savedIds.includes(b.id))`, then the same sort as All.

`BasketExplorer` is already client: call `useBookmarks()`. Empty Saved uses the existing empty panel title `No baskets here yet` with no Build CTA (unlike empty All). Tab stays visible when empty.

## Data and API changes

None. localStorage keys stay `basquet:following` and `basquet:bookmarks`. No env vars, routes on the server, or schema.

## Edge cases and failure modes

- Unknown `/people/[handle]` → 404
- Own profile: no Follow button
- Unfollow: no confirm; button on posts returns
- Last saved basket removed: Saved tab empty, not hidden
- `localStorage` blocked: `createSavedSet` already no-ops persist; toggle still updates the current tab
- Following strip handles with no `getPerson` match: dropped
- Hydration: `createSavedSet` already uses a server snapshot of the seed; first client read may differ if storage was edited — existing behaviour, don’t special-case
- Double click: sync toggle, last click wins

## Acceptance criteria

- [ ] Stranger post shows Follow; after follow the button is gone and their posts appear on Following
- [ ] Profile shows Follow / Following with the mobile toasts; own profile has no Follow
- [ ] `/people/{handle}` shows avatar, dummy follower count, posts; unknown handle 404s
- [ ] Name/avatar on posts, basket hero curator, and leaderboard rows go to that profile
- [ ] Following tab is self + followed; empty copy is `No posts here yet. Follow people from Everyone.`
- [ ] Face strip filters to one person and clears on second tap
- [ ] Leaderboard Following updates after follow/unfollow without reload
- [ ] Basket header bookmark toggles filled lime and the Saved tab
- [ ] Saved tab lists bookmarked baskets; empty shows `No baskets here yet`
- [ ] Seed: Sofia followed, Fintech Rails saved, Priya’s post in Everyone

## Test plan

No new unit tests (app has no follow/bookmark test suite). Browser-check:

1. Feed → Everyone → Follow Priya → toast → she appears on Following and in the strip
2. Tap Priya in the strip → only her posts; tap again → all followed
3. Open her profile → Following → unfollow → toast → she leaves the feed
4. Open `/people/niabuilds` → no Follow
5. Open `/people/nobody` → 404
6. Basket Fintech Rails → bookmark filled; Baskets → Saved shows it; unsave → empty Saved
7. Desktop and phone: bookmark beside share on basket detail
8. Leaderboard Following includes Sofia; unfollow Rohan → he leaves that tab
9. Click curator on a basket hero and a name on the leaderboard → profile

Safari / WebKit: following strip horizontal scroll, no horizontal page scroll. Reduced motion: no new animation.

## Rollout

Dummy data only; no flag. Rollback = revert the PR. When an API exists, swap `createSavedSet` inside the two hooks; UI stays.

## Open questions

None — approach A, full mobile behaviour on web surfaces, Saved as a tab, hide Follow on your own profile.

## Result

Built on 2026-11-11 with everything in scope. Beyond the spec, to match mobile today:

- Profile shows rank and return chips, followers / created / holding counts, and Posts / Created / Holding tabs with empty states (own profile nudges to act)
- Basket page shows friends who hold it; Home has a Friends list; Portfolio shows today's biggest movers
- Profile page renders inside Suspense with `generateStaticParams`, like the basket page, so `next build` prerenders it
