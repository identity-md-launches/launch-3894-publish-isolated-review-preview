# IMD PICKS visual redesign: review preview

An isolated copy of the IMD PICKS redesign, built for the owner's approval. It is not a release. Nothing on imdpicks.com, its domain, DNS or hosting was touched, no wallet was connected and no transaction was sent.

| | |
| --- | --- |
| Source | `identity-md-launches/goal-3893-imd-picks-visual`, branch `main`, `web/` |
| Commit built | `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf` (still the newest on `main` on 2026-12-25) |
| Published folder | `dist/`: 55 files, 11,098,661 bytes (11.1 MB) |
| Folder as Vite wrote it | 55 files, 14,051,493 bytes |
| Public address | Issued by the IdentityMD network when it pins `dist/` after this work is accepted. It did not exist when this was written. |

`dist/` differs from the build in two places. Every other file is byte-identical.

1. **Added:** `preview-commit.txt`, which holds the full commit.
2. **Left out:** `assets/CYZ2qwst/eng.traineddata.gz`, the text-recognition data. See the next section.

## The one missing file

The network accepts at most 8,388,608 bytes per submission. The complete `dist/` alone compresses to 8,768,404 bytes, so it cannot be submitted whole. Three options were open:

- change or recompress the export, which the brief forbids;
- deliver no preview;
- leave out one file.

`eng.traineddata.gz` (2,952,873 bytes) was left out because nothing else that large affects so little. It is used only to read a bet slip from an uploaded screenshot on `#/stake`, which is not one of the eight review routes.

**Effect:** in the preview, uploading a screenshot on `#/stake` shows the app's own message, "The image could not be read. Copy its text or add a game from the schedule." Pasting slip text works. The complete build read the same test image correctly, so this is a limit of the preview, not a fault in the redesign. Rebuilding (below) brings the file back.

## What each route showed

Checked on 2026-12-25 in headless Chromium at 390×844 and 1440×900. The export was served from a sub-path on the build machine, not from the public address. On every route at both widths the redesign stylesheet loaded, headings used Archivo, there was no sideways scroll, and there were no script errors or missing site files.

| Route | What it showed (same at both widths unless noted) | Unavailable message |
| --- | --- | --- |
| `#/` | "Beyond the Odds." hero, "Build your report" and "Live scores" buttons, sports gallery, pricing | **Yes:** "Could not load upcoming events." and "ESPN schedules could not be loaded.", each with "Retry schedules". At 1440 the page also got as far as "Recent research is unavailable." and "The performance record could not be completed." |
| `#/sports/NHL` | NHL banner, search, sport filters, date filter; selection panel at 1440 | **Yes:** "Schedule unavailable: NHL" with "Retry schedules" |
| `#/picks` | "No events selected yet." and "Browse sports"; selection panel at 1440 | No |
| `#/request` | "Bring any sports event." with the event form | No |
| `#/mine` | Connect wallet, saved selections (empty), notifications | No |
| `#/record` | Track Record introduction and Your predictions | Not a schedule. "The performance record could not be completed. No accuracy is shown.", because public Ethereum endpoints refused some reads |
| `#/how` | Seven-step tutorial, payment terms, safer-play information | No |
| `#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf` | The bundled four-game NHL report with BEST PICK cards, marked "Preliminary, unverified" | No |

`photo-credits.html` and `preview-commit.txt` were both served (200). The redesign styles come from `web/src/redesign/` and are in `dist/assets/index-BK8Y1ztg.css`.

Differences the owner may notice:

- **Real games may appear.** Without the `/api/` routes the app asks ESPN directly. ESPN refused the automated browser (403), but it may answer an ordinary one. Any games shown are live ESPN data, not samples.
- **"Paid research is paused"** appears because the production service does not accept requests from other origins. That is expected on a preview.
- **Wallet buttons are the real ones.** The Connect and Swap controls are unchanged production code. The review does not need them.
- **Shared links** still use imdpicks.com for the canonical address and preview image, as built.

One visual defect was found and left alone, because the brief allows no style change: on `#/record` the error icon covers the first letter of the message. Details are in [docs/VALIDATION.md](docs/VALIDATION.md).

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
npx vite build        # empties and rewrites ../dist, including the text-recognition file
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
