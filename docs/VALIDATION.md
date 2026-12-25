# Validation

Everything here was run on 2026-12-25 against commit `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf`.

**Status: complete for a preview that must not change the site, with the limits listed at the end.** The public address did not exist during these checks, so all browser results come from `dist/` served locally from a sub-path.

## Build and tests

| Command (in `web/`) | Result |
| --- | --- |
| `npm ci` | Passed |
| `npx vite build` | Passed. 55 files, 14,051,493 bytes. Vite warned about chunks over 500 kB |
| Rebuild from the delivered `web/` | Byte-identical to the first build |
| `npx tsc --noEmit` | Passed |
| `npm run test:reports` | 163 of 163 passed |
| `npm run test:research-preview` | 9 of 9 passed |
| `npm run test:sports-coverage` | 123 of 123 passed |
| `npm run test:checkout` | 83 of 84 passed. `tests/checkout.test.mjs` needs `contracts/checkout.deployment.json`, which the source repository does not carry |

All of these were repeated for this revision from a fresh clone, with the same results. `git ls-remote` still showed this commit as the newest on `main`.

A recursive comparison of the fresh build with the delivered `dist/` found one difference: the added `preview-commit.txt`. The text-recognition file missing from the first delivery, `assets/CYZ2qwst/eng.traineddata.gz` (2,952,873 bytes, SHA-256 `45b4cb346724ac1774f1c36f42f182b887bcdb28ebe63e6fff90ac41f3fcff91`), is now included. The delivered folder is 56 files, 14,051,534 bytes.

**Submission size:** the restored file adds 2,950,487 bytes to the first delivery when packed by Git, against a limit of 8,388,608 (measured before the documentation edits, which add a few kilobytes). Both deliveries together pack to 10,506,947 bytes.

## Browser checks

Headless Chromium. Repeated on the final `dist/` for this revision:

- `node preview/check-routes.mjs` opened the eight review routes at 390×844 and 1440×900 and exited 0. The README lists what each showed.
- **Reading a screenshot on `#/stake`, both widths:** a white 920×450 image with five lines (Canadiens, Puck line +1.5, 1.91, Montreal Canadiens, Boston Bruins) was uploaded. The language file returned 200 with 2,952,873 bytes and the page added "Montreal Canadiens vs Boston Bruins". The first delivery, given the same image, returned 404 and "The image could not be read."
- The reviewer's steps for the six issues in the README, both widths. All six reproduced.

Run on the first delivery and not repeated, because every file they use is unchanged: `scrollWidth` matched the window at 320 on all eight routes, and at 768 on home, NHL, request, record and recovered. These interactions passed at both widths, with no script errors:

- "Build your report" opens Sports. It is on the first screen at 390 (bottom edge at 689 of 844px).
- Navigation to My Picks, Track Record, How It Works and Sports.
- Keyboard focus shows a 2px outline.
- Searching "tennis" on the NHL page lists matching sports.
- Switching to French and back.
- Submitting the empty request form lists the four missing entries and marks the fields invalid. No request was sent.
- "Download PDF" on the recovered report saves a 924,288-byte PDF.
- Pasting "Canadiens +1.5" on `#/stake` adds one entry.

### Services outside the preview

| Service | Answer | Effect |
| --- | --- | --- |
| `/api/fixtures`, `/api/browse-scoreboard` | 404: not part of a static site | The app falls back to ESPN |
| ESPN | 403 to the automated browser, 200 to a plain request | Schedule unavailable messages. An ordinary browser may get real games |
| Settlement service (`…workers.dev`) | No permission for other origins | "Paid research is paused" |
| Public Ethereum endpoints | Some reads refused (403, 429); in the repeat run most connections failed at the build machine's proxy | Track Record could not be completed |

## Better Interface review

All six domains were reviewed. The brief forbids changing the site, so findings are reported here and none were fixed.

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: skip link, focus outline, form errors, target size, reduced motion. Not checked: screen reader, automated audit, full keyboard walk |
| Layout | Checked: 320, 390, 768 and 1440 as above. Not checked: 200% zoom |
| Writing | Checked: actions, empty and error messages |
| Typography | Checked: font loading, sizes, weights, tracking |
| Colors | Checked: token contrast, and rendered text on solid backgrounds (home). Not measured: 15 text boxes over photos or gradients |
| UI | Checked: empty and error states, buttons. Not checked: wallet-connected and payment states |

### Findings

| Severity | Where | Finding |
| --- | --- | --- |
| Medium | `web/src/redesign/record.css:62` over `web/src/redesign/info.css:137` | On `#/record` the error icon covers the first letter of the message at both widths. `record.css` resets the padding that `info.css` reserves for the icon. **Suggested fix:** set `padding-inline-start: 42px` there for `.note`. Measured: icon x=35–49 over first letter x=39–50 at 390; 115–129 over 119–130 at 1440 |
| Medium | `web/src/researchRequestPage.tsx:57` | After Escape closes the "Add NHL event" dialog, focus is on the page body, although the button that opened it is still there |
| Medium | `web/src/atomic.tsx:584` and `:352` | A failed Ethereum read is reported as "The checkout contract is not on Ethereum yet". `web/src/live.ts:19` keeps the two cases apart, but the message does not |
| Medium | `web/src/main.tsx:166` | Two display lines, "Beyond the Odds." and "Into the game.", come before the text that says what the site offers (at 390: y=401, 513 and 554; button at 643) |
| Medium | `web/src/redesign/homepage.css:25` | The home page uses 16 repeated text sizes at 390 and 15 at 1440, some as small as 10px, against a six-size scale. It uses five weights |
| Medium | `web/src/sports-experience.css:37`, `web/src/redesign/homepage.css:36` | Small capital labels sit above seven home headings, six of them tracked at +0.1em. "Choose your lineup" appears twice |
| Low | `web/index.html` | The canonical address and preview image point to imdpicks.com. Correct for production; a shared preview link shows the production image |

### Design probe

`taste.mjs` on the final delivered home page: 9 of 16 checks passed.

- **Passed:** layout, targets, contrast, glyphs, slogans, repetition, copy budget, motion, share.
- **Failed, expected on a static preview:** render, because of the missing `/api/` routes.
- **Failed, part of the approved design and left as they are:** casing, tracking, eyebrows, type sizes, type faces (five weights), chrome (border and shadow together on the hero).

## Not checked

- The public address, which is issued after delivery. Rerun `node preview/check-routes.mjs https://address/` there.
- Safari or WebKit, Firefox, and physical phones.
- Live schedules with real games, and choosing one.
- Anything needing a wallet. None was connected and nothing was signed or sent.
