# Events in the integrated redesign

The shared entry in `web/src/redesign/index.ts` loads `events.css` after tokens and base. The sports partial follows it and owns the banner, picker, chip rail and outer filter padding. The builder owns the selection panel. This surface uses their existing markup and inherited colors. All rules are screen-only and scoped to `#main`.

## Reading the schedule

- GamesList uses a native Date select and day headings. The filter row has its own divider and labels. A short sport-colored mark introduces each day.
- GameCard retains the full selection button and separate comparison disclosure. The selected rail keeps the sport hue. Small accent text uses the sports layout's lighter color, with a matching fallback outside that layout.
- The fixture itself is the query container. At 380 CSS pixels or narrower, comparison facts stack and padding tightens even when a wide viewport also contains the builder. At 270 pixels or narrower, records move below names and comparison sides stack. The original logo or initial stays with each participant.
- The comparison fallback mark matches the 44 px image slot. Favorite buttons keep their own focus rings. Existing odds weights, label order, disabled states and status wording remain intact.
- ScoreDetails uses the same two-column grid in the board and inline results. The participant and winner label occupy the flexible column, the score spans their rows, and set details use the full width. Board status messages and retry actions wrap together. MLB stat values stack below labels within each team panel.
- Only the existing no-preference media query enables fixture transitions. The live signal remains static. No new asset, gold highlight, text, route or interaction was introduced.

## Evidence and limits

The built web suite matched the input's 549 passes and 52 failures with zero skips. Sports coverage and research preview passed separately. Scratch DOM tests loaded Vite bundles with the complete redesign entry, exercised offline schedule and board states, and opened the bundled historical recovered report.

A separate component replay used all four records in `web/tests/fixtures/real-nhl-4.report.md` at the recorded preparation time. The real selection, favorite, comparison and checkout preview controls were exercised without payment. After the recorded starts the replay also checked the disabled selection button. This never populated the current calendar.

Chromium, Firefox and WebKit could not render a page in this run. The PNGs already in `docs/redesign/screenshots/events/` predate integration. They are historical references only. Recheck the integrated sports and live routes at 390, 768 and 1440 px, 200% zoom, keyboard focus and reduced motion in a working browser. In particular check wrapping within narrow cards beside the builder, the winner and sets rows, and MLB panels with populated data.

The look-v2 item result contains the command results, contrast calculations, input revision and failure comparison.
