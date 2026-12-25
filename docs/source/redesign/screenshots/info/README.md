# Integrated screenshot status

No new screenshots were produced for the revision based on `8046c09087a68626f59f2b1fe87b3dbb329ed4c4`.

The previous `how`, `private`, `empty`, `error` and `loading` images at 390 and 1440 px came from an isolated shell. They were removed rather than presented as evidence of the full redesign layer.

The complete application was built through `web/src/redesign/index.ts`. Chromium's headless shell and full browser both exit with `SIGTRAP` before opening a page. Firefox exits 255 with “Couldn't find the application directory.” The sandbox also rejects a separate request to the local preview address. No responsive, focus, zoom or motion screenshot can be claimed.

The disposable DOM checks are not screenshots. They use actual compiled application code/CSS and bundled content, with external network requests disabled. The recovered NHL report is historical (recovered 2026-12-02; events 2026-12-04), retaining its original preliminary/unverified status. No customer data was invented.

Capture still required with a functioning browser: `#/how`, `#/safe`, disconnected private-report gate, genuine loading/error/empty states, and the existing historical report with all partials loaded, at 390/768/1440 px; also French/Hindi, focus/keyboard, 200% zoom and reduced motion. Do not treat this directory as completed visual acceptance.

See [surface note](../../surfaces/info.md) and the separate item result for measured checks and failures.
