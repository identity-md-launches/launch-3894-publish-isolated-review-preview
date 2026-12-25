# IMD PICKS homepage

The stylesheet is screen-only. `web/src/redesign/index.ts` loads it, alongside every other partial in this folder, through an eager glob after `tokens.css` and `base.css`; nothing here is a standalone or isolated sheet. It uses the shared `--rd-*` tokens. The existing `#root #main.editorial-home` scope distinguishes Home from sports and report pages and has enough specificity to override the earlier screen styles in either order. No TSX change or new attribute is required. The planned `data-page="home"` can coexist with the route class.

## Treatment

- `.arena-strip`, `.arena-eyebrow`, `.sec-head` and `.experience-link` establish the section rhythm. Compact mono labels and mint links leave room for larger display headings.
- `.arena-cover`, `.hero-img`, `.hero::after`, `.hero-copy`, `.hero-tagline`, `.lede`, `.hero-specs` and `.practice-link` use the real `swarm-ice.webp` / `swarm-ice-mobile.webp` hockey photography (1800×750 and 850×572, the dimensions the markup already declares). A solid translucent cutaway protects the headline while keeping the player in full color; the clip-path boundary sits over the photo's dark negative space, not the goaltender. The mobile copy overlaps the lower photo edge. Practice stays in a small corner link.
- At ≤650px the legacy `.hero-img` rule in `editorial.css` carries its own fixed `aspect-ratio: 2/1`, shorter than this surface's `.hero-art { height: 72vw }` frame for the real mobile photo (≈1.49:1). Left unaddressed, the image would render short and leave a bare gap before the overlapping copy panel. `.hero-img` here is given `height: 100%; aspect-ratio: auto` so it fills the frame and `object-fit: cover` (inherited, never touched here) crops it properly instead.
- `.hero-side`, `.hs-list`, `.hs-row` and `.hs-footer` move Next up below the action. The scoreboard can contract for a short status message. The existing responsive limit on visible fixtures is unchanged.
- `.gallery`, `.sport-tiles`, `.tile`, `.tile-art`, `.tile-sport-mark`, `.tile-name` and `.tile-arrow` create portrait covers with room for wrapping names. The arrow clears the label. The rail retains native scrolling and controls. Hover zoom requires a hover-capable device with no reduced-motion preference.
- `.report-experience`, `.experience-intro`, `.pitch-diagram`, `.experience-feature` and `.feature-number` pair an ice-blue field drawing with a numbered dark reading guide. No gold is used.
- `.arena-pricing`, `.arena-tiers` and `.arena-tier-*` present equal tiers in one ruled comparison that stacks into rows on small screens. `.arena-how .steps` uses open columns and oversized step numbers. Home's `.chart-grid` headings and `.facts` separate labels from blue tabular values and allow long values to wrap.
- MobilePick actually renders on Picks. Only the existing `.mobile-picks > .mobile-pick` row and its disclosure, league and name are addressed there. Expanded state uses the existing `aria-expanded`.

## Boundaries

Shared controls, card defaults, chips, tables, dialogs, the site shell, event cards, matchups, actual reports and checkout remain with their owners. The homepage passes local palette values through legacy color variables for inherited surfaces. Gallery controls and links get focus treatment within this surface. No asset, text, route, price or state changes.

[390 px capture](../screenshots/homepage/390.png) · [1440 px capture](../screenshots/homepage/1440.png)

These captures predate this pass and still describe a scratch entry that loaded this stylesheet alone, isolated from the rest of the redesign layer — that setup is stale now that `index.ts` loads every partial together, and the images were not retaken. No working browser was available in this environment (Chromium's sandbox dependencies could not be installed without root; `playwright install chromium` downloaded the binary but `browserType.launch` fails with a missing shared-library error), so no screenshot could be captured or refreshed this time, and the files above were left untouched rather than replaced with anything unverified. Composition was instead checked by reading the rendered route's JSX, the cascade from `editorial.css` and `styles.css` through this sheet, and the real photographs' pixel dimensions (decoded from their WebP VP8 headers) directly.
