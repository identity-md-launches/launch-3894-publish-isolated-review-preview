# IMD PICKS design system

This describes the interface as built from commit `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf`. It was read from the source and checked against the rendered pages. All paths are under `web/src/`. The redesign's own longer reference is [docs/source/redesign/DESIGN-SYSTEM.md](docs/source/redesign/DESIGN-SYSTEM.md).

## Overview

IMD PICKS lets sports fans choose upcoming events and order a research report on them. It looks like sports media at night: near-black navy, large photography, heavy sans-serif headings, one mint accent. Data is blue. Gold means BEST PICK and nothing else.

The redesign is a CSS layer in `redesign/`, loaded last by `main.tsx` through `redesign/index.ts`. The order is the older stylesheets, then `tokens.css`, `base.css`, then the other partials alphabetically. It relies on two hooks in the markup: `data-page` on `<main id="main">` and `data-sport` on `.sport-banner`.

| Partial | Owns |
| --- | --- |
| `chrome.css` | Header, navigation, notifications, account menu, selection dock, footer |
| `homepage.css`, `sports.css`, `events.css` | Home, sport banner and filters, game rows and live boards |
| `builder.css`, `swarm.css`, `checkout.css` | Selection panel and stake slip, research request and progress, payment sheets |
| `account.css`, `record.css`, `report.css`, `report-print.css` | My Research, Track Record, reports on screen, reports on paper |
| `info.css` | How It Works, and shared empty, loading and error states |

## Colors

Defined in `redesign/tokens.css`, except `--text` (`sports-experience.css`). Ratios are computed from the hex values, against ink, surface and raised in that order.

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `--rd-ink` | `#060B14` | Page | |
| `--rd-surface` | `#0F1A2B` | Cards, fields, sheets | |
| `--rd-raised` | `#182740` | Buttons, menus and notes on a surface | |
| `--rd-hair` | `#26364F` | Dividers. Decorative: never the only sign of a control | |
| `--text` | `#F3F5E9` | Body text | 17.87 / 15.83 / 13.58 |
| `--muted` | `#A8B5CA` | Secondary text | 9.50 / 8.42 / 7.22 |
| `--mint` | `#40E5AC` | Primary action, links, focus | 12.22 / 10.82 / 9.28 |
| `--rd-data` | `#6CB4FF` | Figures and charts | 9.02 / 7.99 / 6.85 |
| `--rd-gold` | `#F5B83D` | BEST PICK only | 11.08 / 9.81 / 8.41 |
| `--rd-high` | `#40E5AC` | High confidence, low risk | 12.22 / 10.82 / 9.28 |
| `--rd-mid` | `#F2C14E` | Moderate confidence, warnings | 11.74 / 10.40 / 8.92 |
| `--rd-low` | `#FF8A80` | Low confidence, high risk, errors | 8.63 / 7.65 / 6.56 |
| `--rd-field` | `#6A80A3` | Field outline (needs 3:1) | 4.91 / 4.35 / 3.73 |

Text on mint is `--mint-ink` `#03140D` (11.73). Text on gold is `--rd-gold-ink` `#1A1203` (10.43).

`--rd-sport` tints the banner and nearby rules for the current sport, for example `#8FD3FF` for NHL. It is mint by default and is used for atmosphere, not body text. Older tokens (`--bg`, `--card`, `--card-2`, `--line`) are remapped to the surfaces above.

The interface is dark only. Print switches to paper values in `tokens.css` and `report-print.css`.

## Typography

- **Display, `--rd-display`:** Archivo variable, 100 to 900, Latin only (`redesign/fonts/`), then Space Grotesk, Inter and Noto. Used for headings, the wordmark and large figures.
- **Body, `--font-body`:** Inter, with Noto subsets for Hindi, Thai, Japanese and Chinese (`fonts/`).
- **Monospace:** the system face, for short labels and code-like values.

All faces are bundled. Shared headings (`h1` to `h3`, `redesign/base.css`) use weight 700, line-height 1.12 and -0.01em tracking, or -0.018em on `h1`. Headings in non-Latin scripts and Russian use normal tracking and line-height 1.3.

| Token (`styles.css`) | Size | Use |
| --- | --- | --- |
| `--t-xs` | 13px | Fine print, chips, table heads |
| `--t-s` | 15px | Body |
| `--t-m` | 17px | `h3`, lead-ins |
| `--t-l` | 22px | `h2` |
| `--t-xl` | 28px | Page title |
| `--t-2xl` | 40px, 56px from 900px | Older hero size |

Several partials set their own sizes as well. `homepage.css` uses fluid `clamp()` headings and small tracked labels, so the home page renders far more than these six sizes. Prefer the tokens in new work. Tables and `.num` use tabular figures.

## Layout

- Spacing, `--s1` to `--s8`: 4, 8, 12, 16, 24, 32, 48, 72px.
- `.wrap` centres content with a 16px gutter. `--wrap` is 1360px in `styles.css` and 1440px in effect in the app (`sports-experience.css`).
- `main.wrap` is a one-column grid of `minmax(0,1fr)`, so a wide child cannot widen the page.
- The header is exactly 60px high and the section strip 52px. Other sticky elements are pinned to those heights.

### Responsive behavior

| Width | What changes |
| --- | --- |
| Below 640px | Footer stacks; the notification panel spans the screen |
| Below 651px | The home photo sits above the copy, which overlaps it; actions stay on the first 390px screen |
| Below 761px | Report, step and price columns become one column |
| Below 1100px | The selection panel leaves the side; a fixed dock (`.dock`) appears once events are selected |
| Below 1280px | Navigation moves from the header to a scrolling strip under it |
| From 1100px | Sports and My Picks show the selection panel beside the content |

No sideways scroll was measured on the eight review routes at 390 and 1440, nor at 320. At 768 the home, NHL, request, record and recovered routes were measured.

## Elevation & Depth

Cards are flat: a surface colour and an inset 1px hairline. `--rd-shadow` belongs to things that float, such as sheets, dialogs and menus. The primary button has a soft mint glow. Dialog backdrops are dark with a 6px blur.

## Shapes

`--rd-r` (14px) for cards, dialogs and menus. `--rd-r-s` (10px) for buttons, fields and notes. Chips and badges are pills. The slanted photo edge on banners and the home hero is the recurring brand shape.

## Components

| Component | Source | Notes |
| --- | --- | --- |
| Button `.btn` | `styles.css`, `redesign/base.css` | `.primary` (mint), `.ghost` (outlined), `.small` (36px high). Default height 44px. Disabled loses the glow |
| Field | `redesign/base.css` | 44px high, visible outline, mint border and halo on focus |
| Card `.card`, note `.note` | `redesign/base.css`, `redesign/info.css` | Notes take `.ok`, `.warn` or `.err`, each with its own icon shape as well as colour |
| Chip `.chip`, badge `.badge` | `redesign/base.css` | A pressed chip (`aria-pressed`) turns mint. Badge levels `.s1`, `.s2`, `.s3` map to high, mid, low |
| Sport banner | `sportBanner.tsx`, `redesign/sports.css` | `SportBanner`, one photo per sport from `web/public/img/` |
| Sport finder | `sportFinder.tsx`, `redesign/sports.css` | `SportFinder`: search with suggestions |
| Event row | `games.tsx`, `redesign/events.css` | `GameCard`; the list is `GamesList` |
| Selection panel | `games.tsx`, `redesign/builder.css` | `Slip`: 0 to 14 events, price tiers, one filled action |
| Pick card | `toppicksboard.tsx`, `redesign/report.css` | `EventPicksCard`: gold label, blue probability, worded confidence and risk |
| Load failure `.load-fail` | `redesign/info.css` | States what failed beside a retry button |

Every focusable control shows a 2px outline offset by 2px: mint normally, white on mint-filled controls. "Skip to content" is the first tab stop.

Hover, press and focus use `--rd-fast` (0.15s); entrances use `--rd-slow` (0.4s) with a fade and an 8px rise. Reduced-motion settings switch all of it off.

## Do's and Don'ts

- Do use one `.btn.primary` per view for the main step, and `.ghost` or plain `.btn` for the rest.
- Do pair every confidence or risk colour with its word.
- Do show missing data as unavailable, with a retry. Never show sample data or zero.
- Do scope page styles with `#main[data-page="…"]` and put them in the partial that owns the component.
- Don't use gold for anything except BEST PICK.
- Don't change the header or strip height without updating the elements pinned to them.
- Don't add shadows to cards that sit on the page.

**Adding a page:** render it inside `main.wrap` with a `.page-h` title, build it from `.card`, `.btn` and `.note`, use the spacing and type tokens, and add one partial to `redesign/` only if the shared styles are not enough. It loads automatically.
