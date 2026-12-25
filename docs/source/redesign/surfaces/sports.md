# Sports discovery

Input commit: `8046c09087a68626f59f2b1fe87b3dbb329ed4c4`. The complete redesign is loaded by `web/src/redesign/index.ts`. The existing `main#main[data-page="sports"]` hook in `main.tsx` and `sport-banner[data-sport]` hook in `sportBanner.tsx` are live on this trunk. This sheet changes presentation only; the sport catalogue, photographs, logos, schedules, routes and selection behavior remain sourced from the existing components.

## Treatment

- The active banner label sets `--rd-sport` on the sports page for all 93 catalogue IDs and their 317 unique exact ID/name/alias slugs. The values follow each category's `SPORTS20` color, including league overrides represented in `SPORT_COLOR`. The banner inherits the mapped value, rather than its generic token. All, Favorites and unknown labels retain mint. KHL stays historical and is not added to browsing.
- The banner keeps a dark text field and an angled photograph edge above 650px. Below that, the same bundled photograph appears above a natural-height copy block, including the description and eyebrow hidden by the older finder sheet. This keeps badminton's bright boards behind the photo only. The existing hockey mobile source, error fallback, and source filenames are intact.
- Finder menu, search, buttons, and pressed controls use the sport accent with a light tint under dark selected text. At an effective 195px CSS viewport, the title and finder actions fit by wrapping into full-width rows. The event cards, their selection controls, calendar and sidebar stay with the events and builder sheets.
- Homepage discovery tiles place the existing photograph fully above the caption and use small sport-color cues on icons and hover borders. The NBA photo focus keeps the ball and hoop in frame; table tennis and snooker focus favors their ball while retaining the athlete. No images or logos were replaced or generated.
- `CoveragePanel` remains nested behind operator authentication in `pages.tsx`. Its existing disclosure, row status, sources and timestamps use the sheet's styling; each row retains its inline `--c` value and its real feed state. It was inspected statically and not opened with an operator wallet or signature.

## Integrated preview and checks

The preview was the production Vite output, with all redesign partials loaded, served to Chromium from `dist/` at the local intercepted origin `http://preview.local/`. The isolated preview deliberately blocked external requests. Screenshots therefore show real catalogue content, bundled photographs and genuine schedule error or empty states, with no fixture or customer data invented. There is no hosted preview URL.

| Screenshot | Route / viewport | Provenance |
| --- | --- | --- |
| `screenshots/sports/badminton-390.png` | `#/sports/Badminton`, 390×844 | Bundled badminton photo; external schedule request blocked |
| `screenshots/sports/nba-768.png` | `#/sports/NBA`, 768×900 | Bundled NBA photo; genuine schedule error |
| `screenshots/sports/nhl-1440.png` | `#/sports/NHL`, 1440×900 | Bundled `swarm-ice.webp`; genuine schedule error |
| `screenshots/sports/boxing-390.png` | `#/sports/Boxing`, 390×844 | Bundled boxing photo; external schedule request blocked |
| `screenshots/sports/ufc-768.png` | `#/sports/UFC`, 768×900 | Bundled UFC octagon photo; genuine schedule error |
| `screenshots/sports/football-1440.png` | `#/sports/Football`, 1440×900 | Bundled football photo; genuine schedule error |
| `screenshots/sports/tennis-1440.png` | `#/sports/Tennis`, 1440×900 | Bundled tennis photo; genuine schedule error |
| `screenshots/sports/darts-1440.png` | `#/sports/Darts`, 1440×900 | Bundled darts photo; actual empty-category UI with external requests blocked |
| `screenshots/sports/nhl-finder-esports-1440.png` | `#/sports/NHL`, 1440×900 | Existing Esports catalogue filter opened; no mock data |
| `screenshots/sports/home-gallery-1440.png` | `#/`, 1440×900, gallery crop | Existing sport tiles and bundled photos |

Chromium measured zero document overflow and fitting banner copy at 390, 768 and 1440px. All 317 alias colors matched their underlying catalogue sport. Keyboard focus had a 2px solid outline; Enter opened the finder, Esports populated 34 catalogue choices, choosing Boxing changed the route, Add event opened and Escape closed its dialog, and Live scores navigated to `#/live`. Reduced-motion preference yielded `0s` finder transitions. Sample copy/eyebrow/pressed-chip contrast ratios were 14.04/7.82/8.06 for Boxing, 13.49/13.93/14.95 for Badminton, 13.88/8.79/9.17 for Snooker, and 13.52/13.81/14.79 for UFC.

At a 195px CSS viewport (390px phone at 200% zoom equivalent), the sports content fits, but the shared header leaves 83px of document overflow: the account button reaches x=278. Owner: `web/src/redesign/chrome.css`, medium severity. This sheet does not alter that shared shell. Operator-only CoveragePanel rendering, live provider schedules, report viewing from a customer account, and any payment path were not browser exercised.
