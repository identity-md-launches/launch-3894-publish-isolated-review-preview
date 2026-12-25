# Checkout, funding and swap

The screen rules live in `web/src/redesign/checkout.css`. The build loads all redesign partials through `web/src/redesign/index.ts` after the legacy styles. No hook, runtime asset or payment code was added.

## Reading the sheet

- The heading scrolls with the content. The price appears again beside the event count. This leaves the full scroll area available for errors, final terms, keyboard focus and actions, even in a short viewport.
- Numbered panels follow DOM order. Existing transfer stages keep their own sequence. Archivo headings, mint selection states, blue figures and blue-backed terms use the shared tokens. Amber signals delivery risk. Gold stays reserved for BEST PICK.
- Status rows leave space for the shared icons in `info.css`. The late-delivery checkbox sits below a divider within the warning. A keyboard ring marks both the checkbox and its label.
- The final-payment paragraph in AtomicCheckout shares a class with adjacent estimates. The uninterrupted run reads as one disclosure. Closed fee and terms disclosures explicitly suppress their already-collapsed children so Chromium excludes hidden links from the existing focus loop. Opening the summary restores native layout.
- Labels and amounts can move onto separate lines. Amounts use tabular figures and normal word wrapping. Very long unbroken values can scroll within their row. Addresses can wrap independently. Native decimal inputs retain their own horizontal scrolling.

## Networks and wallets

The swap heading, introduction and cards align to one column up to 560 px wide. At 1000 px and above the network controls and exchange form sit side by side within 1080 px. Network buttons adapt to available space, retain their logos and show selection with a border and check. The flip control sits between the amount panels. Slippage controls share the row. Wallet rows accommodate trailing labels, and the pairing panel constrains the QR image to its available width.

Scoped hooks also cover order funding, approval facts, contract cards and ETH/SOL history rows containing bridge links. Shared chrome, pricing data, navigation, transitions under reduced motion and print handling remain with their existing owners.

## Integrated captures

Under [screenshots/checkout](../screenshots/checkout/), append `-390.png`, `-768.png` or `-1440.png` to each stem. Chromium viewports were 390 × 844, 768 × 1024 and 1440 × 1000 CSS pixels. Narrow swap and bridge captures include the full document. External requests were blocked. Service messages describe the isolated preview only.

| Stem | Route and provenance |
| --- | --- |
| swap | `#/swap`, disconnected Ethereum defaults |
| bridge | `#/swap`, Base to Ethereum with a decimal entered for layout testing and a genuine no-quote response state |
| wallet | `#/swap`, chooser opened without selecting a wallet |
| historical-closed | `#/sports/Boxing`, bundled featured fight from `boxingCards.ts`, browser clock 2026-12-24 17:58 UTC, selected from the card and previewed through the dock |
| historical-risk | `#/request`, first five historical events in `web/tests/fixtures/job-09f1c2d9/report.json` entered through the form with the supplied names, starts, league codes and source URLs. Clock 2026-12-06 13:29 UTC. Checkout shows the 1.5 IMD tier and late-delivery warning |
| historical-fees | Same historical request after Space on the acknowledgement and Enter on Fee breakdown |

The historical captures show archive replay only. Previous staged order and balance images have been removed. No customer records, wallet sessions or quotes were supplied. The disconnected app gates transfer histories, deployment details, adult consent, live funding and approval. Pairing would initiate WalletConnect. Legacy Checkout, EscrowCheckout and EscrowPreview are outside the mounted payment flow. These states were reviewed in source only.
