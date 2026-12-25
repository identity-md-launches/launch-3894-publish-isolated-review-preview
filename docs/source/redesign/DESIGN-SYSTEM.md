# IMD PICKS redesign · design system

Premium international sports media first, restrained AI/Swarm detail second, no mascot.
This layer changes appearance only. It lives in `web/src/redesign/` and is loaded after every
existing stylesheet by the last import of `web/src/main.tsx`.

| File | What it holds |
| --- | --- |
| `tokens.css` | The `--rd-*` properties, the display face, the per-sport accent defaults, the retuned legacy tokens, paper values for print |
| `base.css` | body, headings, links, `.btn`, fields, cards, chips, tables, dialogs, focus ring, scrollbars |
| `index.ts` | Loads `tokens.css`, `base.css`, then every other `*.css` of the folder (alphabetical), by glob |
| `fonts/` | Archivo variable (Latin, 34,928 bytes, woff2) and its licence `OFL.txt` |

## Cascade and ownership

The full Vite entry loads these sheets in order in development and production.

1. Existing styles, editorial, sports-experience, sports-surfaces, forecastRanking, sportFinder, sportBanner and researchRequest.
2. Redesign tokens and base.
3. The twelve partials found by the eager glob, in alphabetical order. Check the development style elements and emitted CSS when changing imports. Source order alone does not establish the result.

| Partial | Owns |
| --- | --- |
| `account.css` | Dashboard, customer history, receipts and order rows on mine and research |
| `builder.css` | Selection slip, My Picks, stake slip and tier details |
| `checkout.css` | Checkout, funding, wallet sheets and swap |
| `chrome.css` | Header, **all header notifications** including the bell, unread badge, popover and its rows, navigation, account menu, dock and footer |
| `events.css` | Game rows, matchups, scores and live boards |
| `homepage.css` | Home features, gallery and introductory sections |
| `info.css` | How It Works and shared empty, loading and error states |
| `record.css` | Public track record and operator ledger |
| `report-print.css` | Report paper, including print colours, type, pagination and print-only elements |
| `report.css` | Report dashboard, boards and analysis on screen only |
| `sports.css` | Sport atmosphere, banner and discovery filters |
| `swarm.css` | Research request, event dialog and job progress |

Ownership follows the component. A report inside a customer page still belongs to the report sheets.
The header notification list always belongs to chrome, even when it uses a ledger class shared with history.
Keep route layout and component-specific adjustments in the owning partial. Shared primitives belong in base.
The detached PDF export has its own styles and no app root.

`main#main[data-page]` follows the resolved page. Sport paths share `sports`, query variants
of live, stake and request share their parent value, and the private, public and recovered
report paths share `research`. The dashboard can be reached under both `mine` and `research`.
The banner uses the active sport label lowercased with whitespace replaced by hyphens.
League aliases can therefore have different attributes from catalogue IDs. Keep these hooks
independent of translations and leave route resolution to the application.

## 1. Palette

Contrast ratios are WCAG 2.x, computed from the hex values. Text needs 4.5:1 (3:1 at 24 px or
19 px bold); a control outline needs 3:1.

### Surfaces

| Token | Value | Use |
| --- | --- | --- |
| `--rd-ink` | `#060B14` | the page |
| `--rd-surface` | `#0F1A2B` | cards, fields, sheets, dialogs |
| `--rd-raised` | `#182740` | a surface on a surface: buttons, menus, notes |
| `--rd-hair` | `#26364F` | hairlines and dividers. Decorative only (1.62:1 on ink): never the only sign of a control |

### Foregrounds, against each surface

| Colour | Value | on ink | on surface | on raised | Use |
| --- | --- | --- | --- | --- | --- |
| `--text` (in effect) | `#F3F5E9` | 17.87 | 15.83 | 13.58 | body text (unchanged legacy token) |
| `--muted` | `#A8B5CA` | 9.50 | 8.42 | 7.22 | secondary text, labels, table heads |
| `--mint` | `#40E5AC` | 12.22 | 10.82 | 9.28 | brand accent, links, primary button, focus ring |
| `--rd-gold` | `#F5B83D` | 11.08 | 9.81 | 8.41 | BEST PICK alone |
| `--rd-data` | `#6CB4FF` | 9.02 | 7.99 | 6.85 | figures and charts |
| `--rd-high` | `#40E5AC` | 12.22 | 10.82 | 9.28 | high confidence, low risk |
| `--rd-mid` | `#F2C14E` | 11.74 | 10.40 | 8.92 | moderate confidence, medium risk |
| `--rd-low` | `#FF8A80` | 8.63 | 7.65 | 6.56 | low confidence, high risk, errors |
| `--rd-field` | `#6A80A3` | 4.91 | 4.35 | 3.73 | field outline (3:1 everywhere) |
| placeholder | `#8E9DB6` | 7.18 | 6.36 | 5.45 | `::placeholder` |
| `--line-2` | `#3B5172` | 2.45 | 2.17 | 1.86 | stronger divider, ghost-button edge. Decorative |

Text on a filled accent: `--rd-gold-ink` `#1A1203` on gold 10.43:1; `--mint-ink` `#03140D` on mint
11.73:1 (13.07:1 on the hover mint `#6BEDC0`).

Rules of colour:

- **Gold is BEST PICK and nothing else.** Not a hover, not a price, not a warning (`--rd-mid` is the warning).
- **Blue is data.** A number the Swarm computed, a bar, a line in a chart.
- **Green, amber, coral are confidence and risk**, always with the word beside them: colour is never the only signal.
- **Mint is the brand.** One primary action per view.
- **`--rd-sport` is atmosphere**: a rule, a glow, a tint under 16 % opacity, a 2–3 px edge. Not body text.

### The sport accent

`--rd-sport` is mint by default. `.sport-banner` now carries `data-sport` (the sport lower-cased,
spaces as dashes: `nhl`, `water-polo`, `all`), and `tokens.css` gives each sport a default accent at
zero specificity (`:where([data-sport="nhl"])`). A partial replaces one with a plain
`[data-sport="nhl"]{--rd-sport:…}`, or sets it on any ancestor to tint a whole region.

| data-sport | Accent | on ink | | data-sport | Accent | on ink |
| --- | --- | --- | --- | --- | --- | --- |
| `nhl` | `#8FD3FF` | 12.13 | | `football` | `#5FE08A` | 11.74 |
| `nba` | `#FF8F4D` | 8.72 | | `cricket` | `#D9C48A` | 11.46 |
| `nfl` | `#9AD66B` | 11.45 | | `golf` | `#A8E6B0` | 13.71 |
| `mlb` | `#E8B17A` | 10.32 | | `motorsports` | `#FF5A6E` | 6.51 |
| `ufc` | `#FF6257` | 6.70 | | `rugby` | `#B5D86A` | 12.19 |
| `boxing` | `#FF86B0` | 8.72 | | `volleyball` | `#FFB199` | 11.26 |
| `tennis` | `#D7F250` | 15.68 | | `floorball` | `#B9A3FF` | 9.14 |
| `water-polo` | `#4FD8E8` | 11.56 | | anything else | mint | 12.22 |

No accent sits within reach of the gold: yellows and ambers are kept out of the sport set on purpose.

### Legacy tokens

The tokens of `styles.css` stay valid. Six are retuned to the new surfaces:

| Token | Before (in effect on screen) | Now |
| --- | --- | --- |
| `--bg` | `#080c0a` | `var(--rd-ink)` |
| `--card` | `#111813` | `var(--rd-surface)` |
| `--card-2` | `#18231b` | `var(--rd-raised)` |
| `--line` | `#2b3a2e` | `var(--rd-hair)` |
| `--line-2` | `#455b49` | `#3B5172` |
| `--muted` | `#a6b3a6` | `#A8B5CA` |

Three things a partial should know about this:

1. `sports-experience.css` and `sports-surfaces.css` set those tokens on `body:has(#root)` and again
   on `main .rdash:not(.pdf-card-layout)`, not on `:root`. The later report retune adds a
   zero-specificity `:where(#root)` guard. The `--rd-*` defaults live on `:root`.
2. Those two sheets had also turned `--mint` into lime `#a3ff72`. Mint stays the brand accent, so
   `--mint #40E5AC`, `--mint-ink #03140D` and `--mint-soft #40E5AC1F` (the values of `styles.css`) are
   back in effect, and the report's `--blue`, `--cyan`, `--green`, `--link` follow `--rd-data`,
   `#5FD6EE`, `--rd-high`, `#8CC4FF`. `--text` is untouched.
3. `--font-display` now resolves to `--rd-display`, so every existing heading takes the new face.

The legacy token retune applies on screen inside the app. Paper uses the print values from
`styles.css` and `report-print.css`. The PDF frame has no `#root`, so the base rules skip it.
In print the `--rd-*` names switch to paper values (`--rd-ink #FFFFFF`, `--rd-hair #D9E0EA`,
`--rd-data #1F5FA8` 6.44:1, `--rd-high #0B7A57` 5.34:1, `--rd-mid #8A5A00` 5.93:1, `--rd-low #B3261E`
6.54:1 on white; gold unchanged), and `--rd-ink` is the white page background.
Use a dark text colour on paper, such as the legacy print foreground `#0B1220`.

## 2. Type

| Role | Family | Token |
| --- | --- | --- |
| Display | Archivo variable 100–900 (self-hosted, OFL 1.1), then Space Grotesk, Inter, the Noto faces, system-ui | `--rd-display` (and `--font-display`) |
| Body, UI | Inter and the Noto faces, unchanged | `--font-body` |

Archivo is Latin only (`unicode-range` set, `font-display:swap`); Hindi, Thai, Japanese and Chinese
use the existing Noto subsets. Chinese display text prefers SC before JP for shared Han glyphs.
Russian uses the existing Inter Cyrillic face. Mixed Latin text can still load Archivo.

Scale (the `styles.css` tokens, unchanged):

| Token | Size | Use |
| --- | --- | --- |
| `--t-xs` | 13 px | fine print, labels, table heads, chips |
| `--t-s` | 15 px | body |
| `--t-m` | 17 px | h3, lead-ins |
| `--t-l` | 22 px | h2 |
| `--t-xl` | 28 px | page title |
| `--t-2xl` | 40 px, 56 px from 900 px | hero |

Shared screen headings (`h1`–`h3`): weight 700, line-height 1.12, letter-spacing −0.01em (−0.018em on `h1` and `.page-h`),
word-spacing 0.08em. Archivo sets a narrow word space: **do not track display text tighter than
−0.03em below 40 px**, or words run together. For Hindi, Thai, Japanese, Chinese and Russian, shared
headings use normal letter and word spacing and 1.3 line-height. Check any custom display
rules with translated headings, especially stacked marks and wrapped lines.
Body line-height stays 1.55. Table heads are 13 px,
600, uppercase, +0.04em. Figures use tabular numerals (`.num`, and every `table`).

## 3. Spacing and shape

Spacing is the 4 px scale of `styles.css`: `--s1` 4, `--s2` 8, `--s3` 12, `--s4` 16, `--s5` 24,
`--s6` 32, `--s7` 48, `--s8` 72. Use the tokens; inside a card 16, between cards 12–16, between
sections 32–48. Touch targets stay 44 px (40 px for chips, 36 px for `.btn.small`).

| Token | Value | Use |
| --- | --- | --- |
| `--rd-r` | 14 px | cards, dialogs, menus |
| `--rd-r-s` | 10 px | buttons, fields, notes (helper; write `var(--rd-r-s,10px)`) |
| pill | 999 px | chips, badges |
| `--rd-shadow` | `0 1px 2px #00000066, 0 18px 44px -20px #000000CC` | things that float: sheets, dialogs, menus. `none` in print |

Cards are flat: surface colour plus an inset 1 px hairline (`box-shadow:inset 0 0 0 1px var(--rd-hair)`),
which adds no size. Depth is for what floats, not for what sits on the page.

## 4. Motion

| Token | Value | Use |
| --- | --- | --- |
| `--rd-fast` | .15s | hover, press, focus, colour changes |
| `--rd-slow` | .4s | something entering: a sheet, a panel, a bar filling |
| `--rd-ease` | `cubic-bezier(.2,.7,.2,1)` | helper, same curve as `--ease`; write `var(--rd-ease,var(--ease))` |

Animate `opacity`, `transform`, colours and shadows only; never size or position properties.
Nothing loops except what already loops. `styles.css` and `sports-experience.css` switch every
animation and transition off under `prefers-reduced-motion`; do not write `!important` motion that
would defeat that. `@keyframes rd-rise` (fade and 8 px rise) is available to every partial.

## 5. What `base.css` restates

Screen only, scoped to the app root. Most rules use `:where(#root)` for low specificity.
The body wash, button corners and hover, page titles and focus rules match legacy selectors
where needed. Surface-specific controls can supply their own focus styles.

- **Page**: ink background with one soft accent wash behind the header (9 % of `--rd-sport`); selection colour.
- **Headings**: display face, weight, tracking as above.
- **Links**: mint, underline at 45 % until hover.
- **`.btn`**: raised surface with hairline; `.primary` mint with a soft glow; `.ghost` outlined, mint tint on hover; disabled loses the glow. Sizes untouched.
- **Fields** (`select`, `input`, `textarea`): surface fill, `--rd-field` outline, brighter on hover, mint with a 4 px halo on keyboard focus; `accent-color` mint.
- **Cards and notes**: `.card` surface with inset hairline, `--rd-r`; `.note` raised.
- **Chips, badges**: pill chips, mint when pressed; `.badge.s1/.s2/.s3` in high/mid/low.
- **Tables**: uppercase muted heads, hairline rows, tabular numerals.
- **Dialogs**: `dialog`, `.sheet`, `.sheet-bg`, `.acct-menu` on the surface with hairline, `--rd-shadow` and a blurred scrim; `.sheet` rises in.
- **Focus ring**: 2 px `--rd-focus` (mint), 2 px offset; white on mint-filled controls.
- **Scrollbars**: `scrollbar-color` from `--rd-field` on ink, with a WebKit fallback.

## 6. Rules a partial follows

1. **One file, your name**: `web/src/redesign/<area>.css`. It is found by glob and loads after `base.css`; do not import it anywhere, and do not import another partial.
2. **Appearance only.** Colour, type, borders, radius, shadow, background, opacity, transform, transition. Do not hide, reorder or replace content; no `content:` that carries wording; no `display:none` on anything a user or a test reads.
3. **Scope by attribute, not by guess**: `#main[data-page="sports"] …` (values: `home`, `sports`, `live`, `picks`, `stake`, `request`, `research`, `mine`, `record`, `swap`, `how`, `admin`) and `[data-sport="nhl"] …`. Keep selectors as light as will win; the older sheets use `#root …` and `main …`, so match them rather than reaching for `!important`.
4. **Tokens, not hex**, for anything in the tables above. A new colour needs a reason and a contrast ratio: 4.5:1 for text, 3:1 for a control edge or large text.
5. **Gold only on BEST PICK.** Confidence and risk only from `--rd-high/mid/low`, with their label visible. Figures in `--rd-data` or `--text`.
6. **Wrap screen colour in `@media screen`** (or `not print`) and leave paper to the print rules; never style `.pdf-card-layout`, which is the PDF export.
7. **Motion from the two durations**, on `opacity`/`transform`/colour, and nothing that fights reduced motion.
8. **Never shrink a touch target**, never remove a focus ring; if you restyle one, keep 2 px and 3:1.
9. **Real imagery and real logos only**, already in `web/public/img`; no stand-in art, and Pepe/Swarm motifs stay small and secondary.
10. **No dependency, no new font.** The display face is `--rd-display`; body is `--font-body`.

## 7. Screenshots

The integrated screen checks in `docs/redesign/screenshots/system/` use the complete production
entry at 390, 768 and 1440 CSS pixels. The report uses the bundled recovered research archive.
The schedule is unavailable in the offline browser session. The selection is empty.

### Historical foundation-only captures

`docs/redesign/screenshots/design-system/`, from the production build served locally in headless
Chromium, with only this item applied (no partial). The sandbox has no route to the schedule
providers, so event lists show the app's own "could not be loaded" state.

| Page | 390 px | 1440 px |
| --- | --- | --- |
| Home `#/` | `home-390.png` | `home-1440.png` |
| Sports `#/sports/NHL` | `sports-390.png` | `sports-1440.png` |
| How It Works `#/how` | `how-390.png` | `how-1440.png` |
| Track Record `#/record` | `record-390.png` | `record-1440.png` |
