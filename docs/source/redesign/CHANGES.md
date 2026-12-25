# IMD PICKS visual review handoff

## Revision and disposition

- **Input:** [identity-md-launches/goal-3893-imd-picks-visual at `8046c09087a68626f59f2b1fe87b3dbb329ed4c4`](https://github.com/identity-md-launches/goal-3893-imd-picks-visual/commit/8046c09087a68626f59f2b1fe87b3dbb329ed4c4). The checkout is **detached HEAD**, with no review branch and no post-input source commit. The input is a merged goal snapshot, not an approved release.
- **Original application base:** [AgentStewLC/launch-3500-imd-picks-complete at `b2e82a918815eb99d7a93784fee0af4e02c189f2`](https://github.com/AgentStewLC/launch-3500-imd-picks-complete/commit/b2e82a918815eb99d7a93784fee0af4e02c189f2). Both commit pages were checked. The original commit is not an object in this goal checkout; its public GitHub tree and the two original source files were used for the comparison below.
- **Preview URL:** pending. The local Vite address is ephemeral and cannot serve as a review URL. Nothing was merged into the original repository or deployed to production. Production requires explicit owner approval after the new review branch and preview have been checked.

## Visual patch represented by the input

`web/src/main.tsx` imports `./redesign/index` after the legacy sheets and adds `data-page` to `<main>`. `web/src/sportBanner.tsx` adds `data-sport` to its existing banner. A comparison with the original base found these as the only two modified `web/src` files outside the new redesign directory: **+80** and **+54** bytes respectively. No business rule, route expression, handler, prop, data binding, report generator or API was changed in those two diffs. The loaded directory has `index.ts` (763 bytes), 14 CSS files (162,662 bytes), the self-hosted Archivo WOFF2 (34,928 bytes) and its licence. The 17 changed WebP sport/hero assets total 1,513,318 bytes versus 773,728 bytes at the original base (**+739,590 bytes**). Other existing WebP and logos were not changed. Photo provenance and licences are recorded in [credits](credits/), with design tokens in [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

Those 17 files in `web/public/img/` are `badminton.webp`, `darts.webp`, `football.webp`, `golf.webp`, `handball.webp`, `motorsports.webp`, `nba.webp`, `nfl.webp`, `nhl.webp`, `rugby.webp`, `snooker.webp`, `swarm-ice-mobile.webp`, `swarm-ice.webp`, `table-tennis.webp`, `ufc.webp`, `volleyball.webp` and `water-polo.webp`.

| Loaded surface | Files | Review purpose |
| --- | --- | --- |
| Shared frame | `tokens.css`, `base.css`, `chrome.css` | Midnight/mint palette, Archivo headings, accessible controls and site shell. |
| Discovery and selection | `homepage.css`, `sports.css`, `events.css`, `builder.css` | Sports photography, sport accents, calendars, event cards and selection ticket. |
| Research and account | `swarm.css`, `account.css`, `record.css`, `info.css` | Research steps, account/history, record charts and document or status pages. |
| Reports and payments | `report.css`, `report-print.css`, `checkout.css` | Gold reserved for BEST PICK, readable report figures and browser print, checkout layout. |

The built CSS contains the shared tokens and the home, sports, research, report and checkout selectors. The app still has its original routes and authentic logos. The separate canvas-generated PDF implementation (`web/src/reportpdf.ts` and `web/src/dashboardPdf.ts`) is byte-identical to the original base; `report-print.css` addresses **browser print / Save as PDF**, not that canvas export.

## How to prepare review on the original repository

1. Create a **new review branch** from the original base commit above. Record its actual branch name and full commit here after the visual patch is applied; neither exists yet in this checkout.
2. Transfer only `web/src/redesign/**`, the two small visual wiring changes in `web/src/main.tsx` and `web/src/sportBanner.tsx`, the 17 changed `web/public/img/*.webp` files, and their photo credits and review documents. Inspect the resulting diff before committing. Do not copy the goal mirror's deletions of `contracts/`, `dist/`, deployment files, legacy docs, `foundry.toml` or other configuration. Do not overwrite business logic that may have advanced on the original repository.
3. In `web/` of that isolated branch run `npm ci`, then `npx --no-install vite --host 127.0.0.1`; inspect the **full loaded layer** through `web/src/redesign/index.ts`. Record a shareable preview URL only after one exists. Do not use any isolated partial screenshot as release evidence.
4. Re-run the branch checks, capture genuine 390/1440 px states and update [SCREENSHOTS.md](SCREENSHOTS.md) with the actual review commit, data source, viewport, date and route. Have the owner approve the review branch and preview explicitly before production deployment.

## Checks measured on input `8046c09087a68626f59f2b1fe87b3dbb329ed4c4`

These are local results for this goal mirror, not results from the future original-base review branch.

| Command | Exit | Measured result |
| --- | ---: | --- |
| `cd web && npm ci --no-audit --no-fund` | 0 | 252 packages installed from lockfile; no manifest edit. |
| `cd web && npm run build` | 1 | Prebuild test runner stopped because this machine has no usable `/tmp`; `web/tests/v212-revision.test.mjs:9` is one named `mkdtemp` failure. No TypeScript or Vite build ran in this command. |
| `cd web && TMPDIR=../test/scratch/tmp npm run build` | 1 | Prebuild reports: 163/163 passed. Checkout: 83/84 passed; `web/tests/checkout.test.mjs:23` cannot read `../contracts/checkout.deployment.json`, absent from the goal mirror. Prebuild stops there. The original base contains that file; no placeholder was supplied. |
| `cd web && npm run typecheck` | 0 | `tsc --noEmit` passed. |
| `cd web && npx --no-install vite build` | 0 | 2,258 modules transformed; built CSS 260,509 bytes (Vite: 50.74 kB gzip). Vite warned that a minified JS chunk exceeds 500 kB; main JS was 2,246.54 kB (829.91 kB gzip). This is a bundle measurement, not a Lighthouse result. |
| `cd web && TMPDIR=../test/scratch/tmp npm run test:research-preview` | 0 | 9/9 passed. |
| `cd web && TMPDIR=../test/scratch/tmp npm run test:sports-coverage` | 0 | 123/123 passed. |
| `cd web && npx --no-install vite --host 127.0.0.1 --port 4173 --strictPort` | ready, then 143 | Local dev preview announced `127.0.0.1:4173` and was later terminated; no hosted URL. A separate-session `curl` could not connect (exit 7), so it is not cited as an externally reachable preview. |
| Scratch Playwright/Chromium against an in-process Vite preview | 0 | 12 routes × 390/1440 px = 24 renders, plus Home→Sports navigation clicks at both widths. `--rd-ink` resolved to `#060B14`, no JavaScript page errors were seen, and measured document scroll widths equalled the viewports. Only public, disconnected, empty/error or bundled recovered data was loaded. |
| Scratch Chromium recovered-report read | 0 | The bundled four-event NHL report rendered the preliminary/unverified label, BEST PICK, probability, odds, explanations and an alternative after load. This is report viewing of bundled existing data; no paid or authenticated flow. |

The browser pass visited Home, NHL, NBA, Live, Picks, Stake, Request, Mine, Record, How, Swap and the bundled recovered route. It did **not** show live event selection, authenticated customer history, a paid research result, a connected wallet, signature, checkout transaction, or live schedules. The NHL route displayed the application's genuine **“Schedule unavailable: NHL”** state. The recovered page rendered under `data-page="research"`; the two `data-page="recovered"` rules listed below therefore do not match. The browser check measured route render and overflow, not full interaction parity, print pagination, accessibility audit or field performance.

The older counts in [photos-combat.md](credits/photos-combat.md) (549/601 with 52 failures after its own setup) and [chrome.md](surfaces/chrome.md) (66/141 in its incomplete install) are **historical reports from isolated work**, not current merged-input check totals. The [69 archived screenshots](SCREENSHOTS.md) are likewise mostly isolated partial previews, with synthetic builder and stubbed checkout examples specifically superseded for final review.

## Open findings and final merged-commit QA

| Severity | Owning file / surface | Finding and update point |
| --- | --- | --- |
| High — evidence gap | `docs/redesign/SCREENSHOTS.md` | No archived screenshot proves the full merged layer, screen report BEST PICK, authenticated account, or real checkout. Capture these on the new original-base review commit using genuine authorized data or genuine empty/error states. Record the input data and report provenance; never fabricate customer data. |
| Medium — visual mismatch | `web/src/redesign/swarm.css:238,249` and `web/src/main.tsx:295,325` | Recovered URLs resolve to page `research`, while two isolated recovered-state CSS selectors require `data-page="recovered"`. Reconcile the visual hook without changing the route or research logic, then recheck loading/error states. |
| Medium — verification blocker | `web/tests/checkout.test.mjs:23` / `contracts/checkout.deployment.json` | The goal mirror omits the original base's contract file, so normal prebuild checkout validation cannot complete here. Re-run `npm run build` on the original-base review branch, without a stand-in deployment file. |
| Medium — live QA gap | Sports/events, Swarm/account and checkout surfaces | Current browser routes had unavailable external schedules and no authorized account/wallet. Recheck real navigation, event selection, report viewing, research progression and checkout display without a transaction on the final branch. |
| Low — performance follow-up | `web/src/redesign/index.ts` and built assets | Vite reports a 2.25 MB minified main JS chunk. Record network waterfall, image loading and mobile performance on the final preview; current bundle sizes alone do not establish loading speed. |

For final QA, update this document with the **actual** original-repository branch/full commit, preview URL, browser and device results, print versus unchanged canvas PDF checks, accessibility and performance measurements, and each blocker’s disposition. Approval for production remains pending.
