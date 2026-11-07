# Basquet web

Next.js 16 (App Router) + Tailwind CSS v4 web app for Basquet, built from the Basquet glass design system. Everything runs on dummy data for now.

```bash
npm install
npm run dev
```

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
- `src/services` – the data layer; swap the mock fixtures in `src/data` for real API calls here
- `src/lib`, `src/hooks`, `src/constants`, `src/types` – pure helpers, hooks, constants and shared types
- `design/` – the HTML sources the Figma screens were captured from (`design/screens`) and the design-system previews (`design/preview`). These are reference only; lint and type-check skip this folder.

## Routes

`/` home · `/baskets` · `/baskets/[id]` · `/baskets/new` · `/portfolio` · `/portfolio/empty` · `/feed` · `/ask` · `/gifts` · `/leaderboard` · `/states` (every interaction state, modal and toast) · `/sign-in` · `/maintenance` · `/unavailable` · 404 and global error pages

## Conventions

- Styling uses Tailwind classes only: no inline `style` and no arbitrary values. New values go into `src/styles/theme.css`.
- One exported component per file, 150 lines max, and anything used twice gets extracted.
