# Track Record and accounting

The integration layer must set `data-page="record"` or `data-page="admin"` on `main#main` and `data-page="home"` on the homepage. Load `web/src/redesign/record.css` with the shared tokens. No additional TSX attributes are required. An optional `data-record-status` on both RecordReadStatus wrappers would let the homepage selector stop relying on the preceding link.

## Scope

- The page heading, introduction, direct status and alert blocks, and the restricted admin prompt establish a reading order. On home, only the status or error immediately following the section heading with the record link is styled.
- The performance history section keyed by `launch-h`, advanced `.rpanel`, `.stats` and accounting totals use large tabular figures above their labels. Flexible rows fill the available width as conditional metrics appear. Unavailable metrics retain the application's ellipsis, Unknown or n/a. Errors and refresh text remain visible.
- The section keyed by `bt-h` and admin address facts use paired columns that stack on narrow screens. History and transfer labels wrap. Disclosure controls and history links have visible keyboard focus.
- Within record/admin `#main`, chart figures use `--rd-data`; the chart rules are deliberately scoped away from homepage metrics and report-owned ranking/pick cards. Bars pair each name and value with a full track. Aligned tier bars preserve equal track lengths. Compare uses solid and outlined fills with explicit labels, scoped to `.cmp-row` containing `.bar-t` to exclude Top Picks. Calibration uses outlined circles with the original sample-size caption and dashed diagonal. Net profit uses a solid line and dashed zero reference. Empty charts show the original message on a plain inset. Data widths, SVG coordinates and accessible names are untouched.
- Screen styles only. Width and chevron transitions require no motion preference. Shared controls, cards, tables, dialogs, navigation, report panels and print styles stay with their respective owners.

## Preview

[Record at 390](../screenshots/record/record-390.png) · [1440](../screenshots/record/record-1440.png)
[Restricted admin at 390](../screenshots/record/admin-390.png) · [1440](../screenshots/record/admin-1440.png)
[Economy tier chart at 390](../screenshots/record/tiers-390.png) · [1440](../screenshots/record/tiers-1440.png)

The checked-in screenshots use the existing app shell and genuine states: Record shows the real failed read with advanced metrics expanded; Admin shows the disconnected gate; the chart crops use the existing Economy tier JSX and app price/split functions. External requests were blocked, so no operator session or live history was available. Browser replay was not available in this run; screenshots are archive provenance, not a new integrated browser capture.

## Integration change

The only source change is `web/src/redesign/record.css`. Chart, bar, SVG and comparison selectors now require `main[data-page="record"]` or `main[data-page="admin"]`; this keeps the record treatment out of homepage metrics and report-owned ranking/pick cards while preserving the original chart geometry, labels, accessible names and data-bound widths. No application text, props, state, handlers, routes or data logic changed.
