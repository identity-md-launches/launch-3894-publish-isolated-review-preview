# Chrome redesign surface

`web/src/redesign/chrome.css` styles the application shell: header, desktop and phone navigation, language control, account menu, notification bell and panel, selection dock and footer. It is the only owner of the header notification styling.

## Rules other surfaces can rely on

- The header is exactly 60px high and the section strip exactly 52px. Other sticky elements are pinned at 60px and 112px, so do not add height or borders to either bar.
- `--chrome-gutter` lines the full-width bars up with `.wrap`. `--chrome-dock` is 88px while the dock floats over the page (below 1100px) and 0 otherwise.
- Header panels scroll inside the window. Below 1280px the notification panel hangs from the header, not from the bell.
- Mint (or the sport accent) marks the current page. Gold is not used; it stays reserved for BEST PICK.
- No dependency, font, image, gradient or `!important`. Motion runs only without a reduced-motion preference.
- Printing a report hides the whole shell through the existing `body.printing` rule.

## Fixed in the integrated review

| Found in the browser | Measured before | Now |
|---|---|---|
| Notification panel ran off the left edge of a tablet | 768px: left edge at -71px (with a long test balance in the header) | 408 to 752px, inside the page gutter |
| A long notification list could not be reached: the panel hangs from a sticky bar and had no height limit | 30 rows: bottom at 1355px in a 900px window | Scrolls inside the panel, above the dock |
| Dock covered the last footer line | 390px: line ends at 810, dock starts at 768. 768px: 990 against 948 | 46px clear at both |
| Dock stayed on screen during checkout on phones, because `#root .dock` outranked the legacy `[hidden]` rule | 390px: visible | Hidden |
| Section strip slid 8px under the header at 640 to 1279px | header 0 to 68, strip from 60 | 0 to 60, then 60 to 112. This matches the 60/112px offsets other sticky elements use |
| Current page marked twice on desktop (old and new underline) | two lines | one |
| Controls below 44px: bell, language, picks, account, dock button | 38 to 42px high | none below 44px |
| Signed out on a phone, Connect stopped short of the right edge (empty bell column) | right edge at 322 of 390 | right edge at 374, on the gutter |
| Header and footer did not line up with page content; footer logo kept the old olive colours | 58px against 16px at 1440 | same gutter, same logo colours |
| Navigation text ran into the bell at 1280px (seen after the 44px change) | en +20, th +32, ru +96px | 0 in 11 of the site's languages |

## Open findings

| Severity | Owner | Finding |
|---|---|---|
| Medium | `web/src/notify.tsx`, `web/src/wallet.tsx` | The notification panel and account menu close only from their own button. Escape, an outside click and a click elsewhere leave them open. Existing behaviour, kept because handlers are out of scope. |
| Low | `web/src/main.tsx` | On a phone the current item in the section strip can start off-screen after a direct load (for example `#/how`). Fixing it needs script. |
| Low | `web/src/main.tsx` (strip) | At 390px, tabbing to "My Research" and "How It Works" leaves up to 33px of the link outside the screen: Chromium does not scroll a link that is already partly visible. The focus ring is still drawn. Scroll padding and scroll snapping did not change it. |
| Low | `web/src/main.tsx` text | "1-800-GAMBLER" can break after "1-" on narrow screens. Fixing it needs a text or markup change. |
| Info | `web/src/redesign/account.css` | Its duplicate bell rules were still present here. `chrome.css` outranks them and now supplies every rule itself, so removing them is safe by reading; the build without them was not tested. |

## Checks

Run with every redesign sheet loaded, in headless Chromium. Full commands, results and test failures are in the item's `result.md`.

- Typecheck and Vite build pass. The test suite gives 549 pass, 52 fail, with the same 52 failures before and after.
- No page overflow, header overlap, control under 44px or off-screen panel at 320, 390, 768, 1024, 1100, 1279, 1280, 1440 and 1920px, or at 200% zoom.
- Lowest text contrast in the shell is 6.85:1.

## Screenshots

In `docs/redesign/screenshots/chrome/`. (A) means the signed-in state was forced in a test-only build with the public IMD token address. No wallet was connected.

| File | Viewport | Route and data |
|---|---|---|
| `account-menu-sports-1440.jpg` | 1440x900 | `#/sports`, account state forced (A). Balance shows the app's own loading state. |
| `account-menu-sports-390.jpg` | 390x844 | `#/sports`, account state forced (A). Balance shows the app's own loading state. |
| `account-menu-sports-768.jpg` | 768x1024 | `#/sports`, account state forced (A). Balance shows the app's own loading state. |
| `bell-empty-sports-1440.jpg` | 1440x900 | `#/sports`, account state forced (A). Genuine empty notification state; live schedules. |
| `bell-empty-sports-390.jpg` | 390x844 | `#/sports`, account state forced (A). Genuine empty notification state; live schedules. |
| `bell-empty-sports-768.jpg` | 768x1024 | `#/sports`, account state forced (A). Genuine empty notification state; live schedules. |
| `bell-historical-how-390.jpg` | 390x844 | `#/how`, account state forced (A). **Historical**: refused request `0x2e341e89…0c77`, the id in `web/tests/v167-revision.test.mjs:31`. It does not belong to the address shown. |
| `bell-historical-how-zoom200-1440.jpg` | 720x450 at 2x (1440x900 at 200%) | `#/how`, account state forced (A). **Historical**: refused request `0x2e341e89…0c77`, the id in `web/tests/v167-revision.test.mjs:31`. It does not belong to the address shown. |
| `dock-open-sports-390.jpg` | 390x844 | `#/sports`, account state forced (A). Three real ESPN events picked through the page. |
| `dock-open-sports-768.jpg` | 768x1024 | `#/sports`, account state forced (A). Three real ESPN events picked through the page. |
| `footer-how-1440.jpg` | 1440x900 | `#/how`, bottom of page, account state forced (A). Dock open below 1100px. |
| `footer-how-390.jpg` | 390x844 | `#/how`, bottom of page, account state forced (A). Dock open below 1100px. |
| `footer-how-768.jpg` | 768x1024 | `#/how`, bottom of page, account state forced (A). Dock open below 1100px. |
| `header-signed-out-sports-1440.jpg` | 1440x900 | `#/sports`, signed out. Live ESPN/MLB schedule data. |
| `header-signed-out-sports-390.jpg` | 390x844 | `#/sports`, signed out. Live ESPN/MLB schedule data. |
| `header-signed-out-sports-768.jpg` | 768x1024 | `#/sports`, signed out. Live ESPN/MLB schedule data. |
| `report-sticky-recovered-1440.jpg` | 1440x900 | `#/recovered/2ca87b37-…`, signed out. **Historical** bundled report from `web/public/recovered/`. |
| `report-sticky-recovered-390.jpg` | 390x844 | `#/recovered/2ca87b37-…`, signed out. **Historical** bundled report from `web/public/recovered/`. |
| `report-sticky-recovered-768.jpg` | 768x1024 | `#/recovered/2ca87b37-…`, signed out. **Historical** bundled report from `web/public/recovered/`. |
