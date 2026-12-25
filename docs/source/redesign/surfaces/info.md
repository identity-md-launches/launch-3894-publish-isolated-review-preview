# Info surface — integrated layer revision

Input: `8046c09087a68626f59f2b1fe87b3dbb329ed4c4`. Application change: `web/src/redesign/info.css` only. No component, copy, route, data, logo, dependency or configuration changes.

All 14 redesign sheets were inspected with their existing components before editing. The actual application continues to import `web/src/redesign/index.ts`; its complete Vite CSS output was used for the checks. No replacement shell or isolated info stylesheet was used as application evidence.

## Appearance and boundaries

| Area | Revision |
| --- | --- |
| `#/how`, `#/safe` | Retain midnight/mint, Archivo and ruled document sections, with marginal headings from 1000 px. The existing alias already resolves to `data-page="how"`; no attribute change is needed. Heading rules now target the document's own section headings. Long headings can wrap. |
| Tutorial | Keep the seven live steps, original actions, counts, `aria-current`, and CSS numbers on the existing hidden pips. Increase the current action's minimum height to 44 px. Allow long step/status labels and actions to wrap. |
| Languages | Reset tracking and word spacing for Hindi/Thai/Japanese/Chinese document and gate headings; include tutorial h3s and the How page's tier caption. Latin headings use gentler tracking. French and Hindi text changes were checked through the existing language selector in a DOM harness; glyph layout was not rendered. |
| Private-report gate | A solid midnight panel with a mint edge, a restrained display heading and a separate privacy disclosure. Scope: `main[data-page="research"] > .card.gate`. It no longer shares an empty-state dashed outline. Preserve the existing connection action and all privacy text. |
| Generic notices | Only direct notices in `main`, `.games`, and `.slip` receive the info panel/icon treatment. Explicitly exclude `.mlb-board` and `.recovered-status`. Use low-specificity `:where()` contexts so surface rules win. State-specific icon shapes, text and borders remain distinct. |
| Protected notices | No info notice rules match checkout/wallet/swap sheets, research forms, Swarm status/wizard/job panels, recovered details, or report boards/text. Their colors, rails and pseudo-elements remain owned by their partials. |
| Failures and empty states | Confine inline error icons to `.load-fail > .err-text`, not arbitrary field errors. Keep Retry and empty-state actions at least 44 px tall with wrapping. Shared empty cards use low specificity. Empty charts belong entirely to `record.css`. |
| Loading | Retain skeleton bars and transform-only sweep, with low specificity so event/home sizing and backgrounds prevail. Sweep and status pulse exist only for `prefers-reduced-motion: no-preference`; the full legacy layer also has an important universal reduced-motion reset. Loading dots apply only to direct main status paragraphs. |

Every info rule remains under `@media screen` and an application-root context. Report printing and detached PDF frames are outside these changes. Gold is not introduced; sport accents and existing state tokens remain intact. No image or runtime asset was added.

## Validation and its limits

Both input and edited trees were built before running the same full web test command, with the same installed dependencies and default build settings:

| Command, from `web/` | Input | Edited |
| --- | --- | --- |
| `npm run typecheck` | exit 0 | exit 0 |
| `npx --no-install vite build` | exit 0 | exit 0 |
| `node --test tests/*.test.mjs` | exit 1; 549 pass / 52 fail / 0 skip | exit 1; 549 pass / 52 fail / 0 skip |

All 52 failing test names and locations match; zero new or resolved failures. This is a measured comparison, not a waiver of those failures. The result artifact lists them. Vite retains its existing large-chunk warning.

Non-rendering checks in disposable `test/scratch/info/`:

- Seven integrated DOM checks pass using the actual compiled application and complete compiled CSS. They cover layer presence, `#/how`, `#/safe`, seven tutorial steps and unchanged links, existing EN/FR/HI language control, the disconnected private gate, empty My Picks → Browse sports navigation, the existing empty research-request form, and the historical recovered report's four cards and Recovery details control.
- The DOM harness serves the actual bundled files from disk and rejects external fetches. Its hash navigation and language changes are programmatically exercised controls, not browser keyboard or layout evidence. No wallet provider is attached or selected. No payment or research submission is performed.
- The historical report is `web/public/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf/`, recovered on 2026-12-02 for four NHL events on 2026-12-04. It remains labelled preliminary/unverified by the application. This is archive replay, not live customer activity.
- Static selector checks protect 26 representative heading/status targets, including the actual recovered-status notice. The previous stylesheet matched 18 of them; the edited stylesheet matches none. These structural probes contain no customer data. Six generic targets still receive their shared styles, and all 13 How headings receive the Hindi tracking reset.
- All info animations are guarded by the motion preference. Declared-token contrast calculations include disclosure text 8.42:1 on the gate, notice text 14.97:1 on the raised panel, error text 8.63:1 on ink, and button text 11.73:1 on mint. These are nominal palette calculations, not a rendered contrast audit.

CSS source: 11,334 → 14,283 bytes (+2,949; gzip +394). Complete emitted CSS: 260,509 → 262,862 bytes (+2,353; gzip +208). No production dependencies, application assets or JavaScript changed.

## Browser evidence and outstanding review

Chromium installation succeeded after moving its temporary download directory into scratch, but both headless shell and full Chrome exit with `SIGTRAP` before a page opens. Firefox installation succeeded but startup exits 255 with “Couldn't find the application directory.” No page was rendered or captured. A local Vite preview announced `http://127.0.0.1:4173/#/how`; a separate reachability check was rejected because sandbox policy blocks local/private addresses. This is not a reachable public preview.

The ten old 390/1440 screenshots were isolated-shell evidence and have been removed (2,408,382 bytes). See [screenshot status](../screenshots/info/README.md). There are no new screenshots. Required 390/768/1440 px, 200% zoom, real font/contrast/overflow, reduced-motion rendering, and focus/keyboard checks remain **untested**, as do live event selection, live research, and checkout interaction in a real browser. Printed output was not visually checked.

Outstanding ownership:

- **P1 — visual acceptance blocked:** this surface and integrated layout need browser review; owner `web/src/redesign/info.css` with the full redesign layer. The browser failures are infrastructure findings, not a demonstrated application defect.
- **P1 — existing failing regression suite:** owners are the files listed in the result's failure table. Missing contract artifacts, Node extensionless-module imports and existing assertion mismatches remain outside this CSS item.
- **P2 — recovered route styling hook:** `web/src/redesign/swarm.css` has `main[data-page="recovered"]` selectors, but `web/src/main.tsx` resolves that route to `data-page="research"`. Confirmed by the DOM route check; those particular Swarm selectors cannot match. Left to the Swarm owner.
- **P2 — existing bundle size warning:** `web/src/main.tsx` and its dependency graph still produce a main chunk above Vite's 500 kB threshold. Loading/paint performance was not measured; this item adds 208 gzip bytes to the compiled CSS.

No other worker's changes were present or tested. No merge or deployment was performed. The supplied checkout's Git metadata is read-only; a separate `look-v2-info` review branch was created in scratch, while deliverable edits remain in the assigned checkout paths. The scratch commit also failed with `Author identity unknown`; no new commit or author/configuration change was made.
