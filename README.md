# Basquet web

Next.js 16 (App Router) + Tailwind CSS v4 web app for Basquet, built from the Basquet glass design system. Data comes from the Basquet backend (`basquet-backend`); sign-in is Privy (email code, embedded wallet on Base).

```bash
cp .env.example .env.local   # add your Privy app ID; the backend URL defaults to http://localhost:3000
npm install
npm run dev -- --port 3100   # the backend uses 3000
npm test && npx tsc --noEmit && npm run lint && npm run build
```

The browser calls the backend through `/api` on this site (a rewrite in `next.config.ts`), so the backend needs no CORS setup. Server Components read Privy's `privy-token` cookie and forward it as a Bearer token; client components use `getAccessToken()`.

## Domains

The landing site lives on `basquet.trade` and redirects `/baskets/*`, `/gift/*` and `/people/*` to this app on `app.basquet.trade`, so old and shared links keep working. Links this app creates always use `NEXT_PUBLIC_SITE_URL`.

## Environment variables

Set these in Vercel for **Production** and **Preview** (Preview with its own backend URL, site URL and `NEXT_PUBLIC_APP_ENV=preview`).

| Variable | Needed | What it is |
| --- | --- | --- |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Yes | Privy app ID. Empty shows a setup note on the sign-in card. Add the site's domains to Privy's allowed origins. |
| `NEXT_PUBLIC_PRIVY_CLIENT_ID` | No | Privy app client for this origin. |
| `NEXT_PUBLIC_API_URL` | Yes | The backend, e.g. `https://api.basquet.trade`. Read at build time for the `/api` rewrite. |
| `NEXT_PUBLIC_SITE_URL` | Yes | This web app's URL (`https://app.basquet.trade`), used for share links, gift links and Open Graph images. |
| `NEXT_PUBLIC_LANDING_URL` | Yes | The landing site (`https://basquet.trade`, the default): Privacy policy and Terms links, and where people go after deleting their account. |
| `NEXT_PUBLIC_APP_ENV` | Yes | `production` or `preview`; tags Sentry events. |
| `NEXT_PUBLIC_SENTRY_DSN` | No | Sentry DSN; Sentry is off without it. |
| `SENTRY_AUTH_TOKEN` | No | Server-only, build time: uploads source maps to Sentry (org `basquet`, project `basquet-web`). Skipped when unset. |
| `NEXT_PUBLIC_POSTHOG_KEY` | No | PostHog project key; analytics is a no-op without it. |
| `NEXT_PUBLIC_POSTHOG_HOST` | No | Defaults to `/ingest`, proxied to PostHog US. |

## Observability

- **Sentry** (`@sentry/nextjs`): `src/instrumentation.ts` (server and edge), `src/instrumentation-client.ts` (browser), `src/app/global-error.tsx`. Events go through `/monitoring` on this site. No PII; the user is only `{ id: privyUserId }`; 4xx API errors aren't reported.
- **PostHog** (`posthog-js`): started in `src/instrumentation-client.ts`, through the `/ingest` proxy. Pageviews on route change, identify with the Privy user ID, reset on sign-out. Events match mobile and backend: `order_filled`, `order_failed`, `gift_sent`, `gift_claimed`, `basket_created`, `basket_copied`. Session replay is off and inputs are masked.

## Structure

- `src/styles` – design tokens (`tokens.css`), the Tailwind theme (`theme.css`, Tailwind v4's config), and custom utilities (`utilities.css`, `layout.css`)
- `src/components` – shared UI, grouped by purpose:
  - `ui` buttons, icons, tags, chips, switches and other small controls
  - `brand` logo, Ask mark and the card glow
  - `forms` text field, amount input, segmented control, payment method picker, composer
  - `data-display` panels, list rows, tables, section heads, empty states, action row
  - `charts` line, performance, sparkline and allocation charts
  - `dialogs`, `menus`, `toasts` overlays and their parts
  - `layout` app shell, system page shell, columns, card grid, mobile dock
  - `navigation` sidebar, top bar, app bar, back button, tab bar, site nav
  - `market` basket cards, stock rows, stock icons
  - `social` posts, reactions, leaderboard, Ask bubbles
  - `wallet` deposit flow, payment failed, portfolio header, gift card
  - `notifications` bell menu, items and shared state
- `src/features/*` – components used by a single feature (trading, portfolio, gifts, builder…)
- `src/api` – the backend client (browser and server), DTO types and mappers
- `src/services` – backend reads for Server Components; `src/services/client` – calls the browser makes (orders, follows, gifts, Ask…)
- `src/lib`, `src/hooks`, `src/constants`, `src/types` – pure helpers, hooks, constants and shared types
- `design/` – the HTML sources the Figma screens were captured from (`design/screens`) and the design-system previews (`design/preview`). These are reference only; lint and type-check skip this folder.

## Routes

`/` home · `/baskets` · `/baskets/[id]` (+ `opengraph-image`) · `/portfolio` · `/portfolio/empty` · `/activity` · `/feed` · `/people/[handle]` · `/ask` · `/gifts` · `/gift/[code]` · `/leaderboard` · `/learn` · `/notifications` · `/settings` · `/menu` · `/states` (every interaction state, modal and toast) · `/sign-in` · `/welcome` · `/maintenance` · `/unavailable` · 404 and global error pages

## Conventions

- Styling uses Tailwind classes only: no inline `style` and no arbitrary values. New values go into `src/styles/theme.css`.
- One exported component per file, 150 lines max, and anything used twice gets extracted.
