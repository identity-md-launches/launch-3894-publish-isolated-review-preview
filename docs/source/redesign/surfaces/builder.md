# Selection and Stake builder

The only shipped change is `web/src/redesign/builder.css`. Review it through the production Vite bundle with `src/redesign/index.ts` loaded. The shared tokens provide Archivo, midnight surfaces, mint actions and the current sport accent. Blue identifies counts and prices. Gold stays with BEST PICK.

## Integration boundaries

- `games.tsx` renders Slip on Sports and My Picks. The ticket stays within the existing aside. Its scrollable list retains the source count and the original eligibility rules. A dashed coral edge, strike and status distinguish expired games. The dashed price divider stays inside the border. The first-tier amount still comes from the app even when no event qualifies.
- `main.tsx` renders MobilePick under `main[data-page="picks"]` below 700px. The compact row gives the disclosure and Remove separate space. Compatible expanded and focus styles from `homepage.css` can still apply. Nothing here targets the homepage or the dock's copy of RemovePick. At dock widths, the panel adds only 8px to the document's existing 120px header clearance. Bottom scroll padding applies only with the populated panel mounted.
- `stakePage.tsx` keeps its import, unlisted request, selection and order sequence. The unlisted request is a secondary callout. A solid mint edge and tinted field identify ready rows. Unchecked excluded rows have a dashed coral edge and muted market text. Blue indicates a row awaiting input. The original checkbox, status, ready count and order summary provide cues independent of color.
- `tiers.tsx` supplies the same table to the slip, How It Works and checkout. Container queries use the actual space available to the table, including the 298px content area of the 340px desktop panel. The active row follows the existing class and aria-current attribute. The current `atomic.tsx` checkout renders Fee breakdown outside main. Its summary, terms and modal belong to checkout. The legacy PayTerms in `escrow.tsx` is also outside main, so the old main-only PayTerms selectors were unreachable.
- Row entry and meter transitions are limited to no-preference motion. No new assets, fonts, dependencies, markup or data changes.

## Evidence and provenance

The former `picks-slip-390.png` and `picks-slip-1440.png` depicted five invented events. Both were removed. The former Sports shot was retired too. Current files are in [the builder gallery](../screenshots/builder/).

Plain `picks-*` and `stake-*` show genuine empty states in a fresh browser. All `historical-*` images are **historical archive replay**, never live recommendations or customer selections. The source is [the four-event recovery manifest](../../../web/public/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf/manifest.json). Its NHL records retain their labels, IDs, league and starts. A scratch browser harness supplied the participant names from each “away at home” label in the schedule reader's input format. No odds, logos, form, results or customer records were added. Other remote reads were blocked. The app renders its own fallbacks.

The browser clock used the manifest creation time, 2026-12-02 00:48:44.588 UTC. All four events start on December 4 at 00:00 UTC. Picks were added via Sports. Stake's manual schedule selector used the first two, with the first unchecked. The closed view used December 5 at 00:00 UTC after removing the first two. The recovered report is preliminary and unverified.

| View | 390 × 844 | 768 × 1024 | 1440 × 900 |
| --- | --- | --- | --- |
| Empty My Picks | [Phone](../screenshots/builder/picks-390.png) | [Tablet](../screenshots/builder/picks-768.png) | [Desktop](../screenshots/builder/picks-1440.png) |
| Empty Stake | [Phone](../screenshots/builder/stake-390.png) | [Tablet](../screenshots/builder/stake-768.png) | [Desktop](../screenshots/builder/stake-1440.png) |
| Historical My Picks | [List](../screenshots/builder/historical-picks-390.png), [total](../screenshots/builder/historical-total-390.png), [closed](../screenshots/builder/historical-closed-390.png) | [Total](../screenshots/builder/historical-picks-768.png) | [Aside](../screenshots/builder/historical-picks-1440.png) |
| Historical Stake | [Rows](../screenshots/builder/historical-stake-390.png) | [Rows](../screenshots/builder/historical-stake-768.png) | [Page](../screenshots/builder/historical-stake-1440.png) |
| Historical integration | [Checkout fees](../screenshots/builder/historical-fees-390.png) | | [Sports](../screenshots/builder/historical-sports-1440.png) |

Empty and desktop builder captures include the full page. Other captures show the viewport. Chromium checks covered keyboard navigation, reduced motion, selected contrast pairs, 320px reflow and 200% desktop zoom emulation. No wallet, transaction or research submission was used.
