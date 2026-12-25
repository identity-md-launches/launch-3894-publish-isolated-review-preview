# IMD PICKS visual redesign: review preview

An isolated copy of the IMD PICKS redesign, built for the owner's approval. It is not a release. Nothing on imdpicks.com, its domain, DNS or hosting was touched, no wallet was connected and no transaction was sent.

| | |
| --- | --- |
| Source | `identity-md-launches/goal-3893-imd-picks-visual`, branch `main`, `web/` |
| Commit built | `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf` (still the newest on `main` on 2026-12-25) |
| Published folder | `dist/`: 56 files, 14,051,534 bytes (14.1 MB) |
| Public address | Issued by the IdentityMD network when it pins `dist/` after this work is accepted. It did not exist when this was written. |

`dist/` is the complete build, exactly as Vite wrote it (55 files, 14,051,493 bytes), plus `preview-commit.txt`, which holds the full commit. An earlier copy of this preview lacked the text-recognition file `assets/CYZ2qwst/eng.traineddata.gz`. It is now included, so reading a bet slip from a screenshot on `#/stake` works.

## What each route showed

Checked on 2026-12-25 in headless Chromium at 390×844 and 1440×900. The export was served from a sub-path on the build machine, not from the public address. On every route at both widths the redesign stylesheet loaded, headings used Archivo, there was no sideways scroll, and there were no script errors or missing site files.

| Route | What it showed (same at both widths unless noted) | Unavailable message |
| --- | --- | --- |
| `#/` | "Beyond the Odds." hero, "Build your report" and "Live scores" buttons, sports gallery, pricing | **Yes:** "Could not load upcoming events." and "ESPN schedules could not be loaded.", each with "Retry schedules". Not schedules: "Recent research is unavailable." and "The performance record could not be completed." |
| `#/sports/NHL` | NHL banner, search, sport filters, date filter; selection panel at 1440 | **Yes:** "ESPN schedules could not be loaded." with "Retry schedules" (in an earlier run, "Schedule unavailable: NHL") |
| `#/picks` | "No events selected yet." and "Browse sports"; selection panel at 1440 | No |
| `#/request` | "Bring any sports event." with the event form | No |
| `#/mine` | Connect wallet, saved selections (empty), notifications | No |
| `#/record` | Track Record introduction and Your predictions | Not a schedule. "The performance record could not be completed. No accuracy is shown.", because the public Ethereum endpoints could not be read from the build machine |
| `#/how` | Seven-step tutorial, payment terms, safer-play information | No |
| `#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf` | The bundled four-game NHL report with BEST PICK cards, marked "Preliminary, unverified" | No |

`photo-credits.html` and `preview-commit.txt` were both served (200). The redesign styles come from `web/src/redesign/` and are in `dist/assets/index-BK8Y1ztg.css`.

Differences the owner may notice:

- **Real games may appear.** Without the `/api/` routes the app asks ESPN directly. ESPN refused the automated browser (403), but it may answer an ordinary one. Any games shown are live ESPN data, not samples.
- **"Paid research is paused"** appears because the production service does not accept requests from other origins. That is expected on a preview.
- **Wallet buttons are the real ones.** The Connect and Swap controls are unchanged production code. The review does not need them.
- **Shared links** still use imdpicks.com for the canonical address and preview image, as built.

## For the owner to decide

An independent review found the issues below in the redesign itself. All were reproduced. None was changed here, because this preview must show the site exactly as built. Fixing one needs a commit in the source repository and a rebuilt preview.

| Issue | Suggested fix |
| --- | --- |
| **Checkout, `#/request`:** when Ethereum cannot be read, the dialog says "The checkout contract is not on Ethereum yet", which was not verified | Say "Could not verify checkout on Ethereum. Nothing was charged. Your selection is saved in this browser." and keep payment closed |
| **`#/record`:** the error icon covers the first letter of the message | Set `padding-inline-start: 42px` on that notice |
| **`#/sports/NHL`:** closing "Add NHL event" with Escape loses the keyboard position | Return focus to the button that opened the dialog |
| **Home, hero:** two display lines come before the text that says what the site sells | Headline "Build a sports research report", one line of explanation, and "Browse sports" on the button |
| **Home, sections:** small capital labels sit above seven headings, and "Choose your lineup" appears twice | Remove the labels and make the headings descriptive |
| **Home, text sizes:** 16 repeated sizes and five weights at phone width, some text only 10px | Use the existing five-step scale plus the hero size, and three weights |

The first three are defects. The last three are design choices. File and line references are in [docs/VALIDATION.md](docs/VALIDATION.md).

## Install, preview and rebuild

You need Node 24 (the version used here) and npm.

```sh
cd web
npm ci
npx vite preview      # serves the committed ../dist at the address it prints
```

To rebuild:

```sh
cd web
npx vite build        # empties and rewrites ../dist
printf 'c7f8eb93ba6a5561b787c2ac3f876039e353f4cf\n' > ../dist/preview-commit.txt
```

Use `npx vite build`, not `npm run build`: its prebuild tests need `contracts/checkout.deployment.json`, which the source repository does not carry. `npm run typecheck` works.

## Check the published address

The same check can be run against the public address once it exists:

```sh
node preview/check-routes.mjs https://the-preview-address/
```

With no address it serves and checks the local `dist/`. It needs Playwright with Chromium; the file's header explains how to point to it. It exits 0 when every route renders with the redesign styles, without sideways scroll or script errors.

## Contents

- `dist/`: the preview
- `web/`: the source and lockfile at the commit above, unchanged
- `DESIGN.md`: the implemented design system
- `docs/VALIDATION.md`: commands, results, review findings and limits
- `docs/source/`: the source repository's own documents, without their screenshots (about 20 MB). Its older root `DESIGN.md`, written before the redesign, is `docs/source/DESIGN-before-redesign.md`
- `preview/check-routes.mjs`: the route check

## After launch

The owner approves or rejects the preview. Production needs its own complete build and its own approval.
