# Quality report — S051 (Buying Guide, pack A)

File: `content/articles/best-industrial-sewing-machine-for-leather.mdx`  ·  3975 words  ·  2026-12-15

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 144 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 11 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 10 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 3975 words, target 2600–5500 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 57 chars: 11 Best Industrial Sewing Machines for Leather (US Guide) |
| 18 | Meta description is 140-160 characters | **PASS** | 160 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks (auditor judgement)
- 05 Best-for reasons: **Yes** — each role is tied to a cited spec (e.g. "rated up to 7/8 inch thick" for the 5100).
- 08 Variant attribution: **Yes** — specs use the exact variants (2750 PRO, 4800 PRO, 5100 Fully Loaded, DNU-1541S not -7); the 2750 PRO reducer was corrected from the product page variant name (C1460).
- 15 Safety claims: **Yes** — none made.
- 16 No implied first-hand use: **Yes** — "We have not sewn on these machines."

## Revision history
1. Audit 1: three fails (unit-figure regex hit on product ids, a forbidden word "guaranteed", description 168 chars) — fixed. 2. Self-check against Techsew pages: 2750 PRO and 1660 PRO configurations include a speed reducer; text corrected, claims C1460-C1461 added.

## Unresolved / limits
- Consew: no maker product page; warranty and price are dealer-listed (claim C1446 labelled inference).
- Owner notes (R0027-R0029) come from search-result summaries of forum threads (pages 403), confidence low; Reddit unavailable.
- 0 competitor pages reached directly.
- Ultrafeed LSZ has no maker-stated leather thickness.
- Brand URL for Consew is the brochure PDF; product photo may not fetch.
