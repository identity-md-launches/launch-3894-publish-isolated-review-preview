# My Research, history and receipts

The active layer loads through `web/src/redesign/index.ts`. The account partial is screen-only. Header notifications belong to `chrome.css`. Account preferences still use the Notifications section in `web/src/pages.tsx`.

## Layout and ownership

- `#/mine`, `#/dashboard` and `#/history` render Dashboard with `data-page="mine"`. Bare `#/research` renders Dashboard with `data-page="research"`. The notification section identifies Dashboard so the title and columns stay off private and recovered report pages.
- The disconnected view pairs saved selections with notification settings from 62rem up. Narrow screens follow source order. The pitch illustration is decorative inline SVG in the prompt background from 48rem up. The text and button remain separate from it.
- History rows wrap actions and badges independently. Paid rows, escrow links and saved selections keep their original elements. Mint, data blue and coral distinguish statuses alongside existing text. Only the row background transitions, with motion allowed.
- Receipt line items and dashboard transactions use tabular figures and wrapping monospace links. The rules target the ledger following the receipt heading and the standalone ledger card. Report artifact lists, the header panel and print layouts have separate owners.

## Integrated checks

[Captures](../screenshots/account/) cover the 390, 768 and 1440 CSS pixel layouts. Compare [original desktop](../screenshots/account/before-saved-1440.png) with [current desktop](../screenshots/account/saved-1440.png) and [original phone](../screenshots/account/before-saved-390.png) with [current phone](../screenshots/account/saved-390.png). These are historical replays of the first NHL event from bundled job `2ca87b37-1f36-4fad-a9c5-abc236b42cdf`, saved through the UI in a fresh browser with its clock set to the recovery time. No customer account or purchase is represented.

Keyboard checks covered the disconnected wallet chooser, the notification preference and the saved row. The archived report loaded after an interrupted fetch and Retry. At 200% Chrome zoom the account main fits all three widths. At 390px zoomed to 195 CSS pixels the shared header overflows. Connected balances, paid history, escrow actions and populated receipts were reviewed in source only. No wallet was connected.
