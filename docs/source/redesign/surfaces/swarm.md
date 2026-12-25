# Swarm research

`web/src/redesign/swarm.css` loads with every other sheet through `web/src/redesign/index.ts`. Check changes against the full layer, not this sheet alone.

## Surface boundaries

- `.research-request-page` scopes the headline, request form, market choices, event list and summary. A light blue rule and tabular counts distinguish the order summary from the entry form. The request-specific input palette replaces the existing green overrides. The form stacks below 601px.
- `dialog.add-event-dialog` retains its native behavior and sticky actions. The heading divider, matching footer and extra focus scroll margin separate the controls from the scrollable fields.
- `.research .stages.progress`, `.live-swarm` and `dl.swarm-job` group stages, events and job facts. Fine rules separate rows. Completed and pending steps use solid and hollow markers. The network stays static because it conveys no progress.
- Waiting uses `.research > .note[role="status"]:has(+ .live-swarm)`. Refusal uses the direct alert callout. Follow-up uses the direct stacked card with an expandable section heading. Errors retain their text and use a coral edge.
- JobProgress uses the status stack containing `figure.wizard`. A 42px illustration sits beside the status. Only the researching caption pulses, and only with motion enabled.
- `.recovered-status`, `.recovered-details` and the recovered route's standalone loading, missing and error sections distinguish preliminary work from verified results. Recovery and job facts use one column up to 600px and a 13rem label column above it.
- Request radios sit level with their labels in a 44px row. Date and time fields keep a ring while the native picker button has focus.

## Integration

Use the agreed `main[data-page="recovered"]` from the first route segment, even though navigation groups this route under research. No additional TSX change is required. Optional dedicated classes for Waiting, FollowUp, RefusalCard and JobProgress would remove reliance on their current DOM relationships.

Shared controls, generic dialogs and cards, sport discovery, navigation, report content, export and print layouts remain with their respective owners. No new assets, dependencies, data or behavior.

## Specificity to keep

Other sheets repaint `#root .note` and `#root .card`. Waiting, error, wizard and recovery notes, and the accented refusal and follow-up cards, therefore carry `#root` here. Without it they all look like neutral info boxes.

## Integrated evidence

Screenshots in `docs/redesign/screenshots/swarm/` were taken from a production build of the full layer in headless Chromium 158, with every external host blocked.

| File | Route and state | Data |
| --- | --- | --- |
| `request-{390,768,1440}`, `request-zoom200` | `#/request`, empty form | No data. Zoom is a 720x450 viewport at 2x scale |
| `validation-390`, `market-390` | `#/request`, existing validation and exact-market expansion | No data |
| `dialog-{390,1440}` | `#/sports` then Add an event | Empty form over the genuine schedule-unavailable state |
| `recovered-{390,1440}`, `recovery-facts-{390,1440}` | `#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf` | Bundled report, historical |

Waiting, stage, telemetry, refusal and wizard states need an on-chain request. They were checked for style with placeholder markup only and have no screenshot.

## Open

- Medium, `web/src/researchRequestPage.tsx` (`AddEventDialog`): Escape closes the dialog but focus lands on `body`, not the button that opened it. CSS cannot change this.
