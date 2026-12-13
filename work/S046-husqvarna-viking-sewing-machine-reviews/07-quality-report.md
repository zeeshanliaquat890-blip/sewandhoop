# Quality report — S046 (Buying Guide, pack A)

File: `content/articles/husqvarna-viking-sewing-machine-reviews.mdx`  ·  4576 words  ·  2026-12-13

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 177 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 11 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 17 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 4576 words, target 4400–6400 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 59 chars: Husqvarna Viking Sewing Machine Reviews: 11 Models Compared |
| 18 | Meta description is 140-160 characters | **PASS** | 155 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks (auditor judgement)
- 05 Best-for roles have evidence-based reasons: **Yes** — e.g. "It earns the top role because it balances features, space and coverage" followed by cited specs; each role is tied to a cited feature (one-step buttonhole, 29 needle positions, thread cutter, piecing foot, 10 in space, 240 x 150 mm field).
- 08 Variant attribution: **Yes** — every figure cites the ledger row for that exact model (Opal 650/670/690Q kept separate; Emerald 118 uses 18 stitches, not the 70 "stitch functions").
- 15 Safety claims: **Yes** — none made.
- 16 No implied first-hand use: **Yes** — "This guide is research-based... we have not sewn on any of these machines."

## Revision history
- Cycle 1: FAIL on checks 06 (warranty tier written as 20/5/1 matched the rating pattern; rewritten as 20-5-1, and a quoted phrase removed), 12 (a bare $3,000 figure replaced by words), 13 (word count; added choosing, Opal comparison, left-out and checklist sections). Cycle 2: script verdict PASS. No check weakened.

## Notes for the owner
- husqvarnaviking.com did not serve a US product page from the build environment (GitHub Pages 404). Specs and Brand URLs are the singer.com product pages (the brand owner's US store and support center). Revisit if a canonical husqvarnaviking.com page exists.
- Designer Quartz 29 and Designer Jade 35 dropped: product pages say warranty "up to 20 years", support center puts them in 10-2-1 (Conflict rows C1294, C1295).
- Opal 690Q page text says "refurbished" though the listing is a new-machine handle; a separate Refurbished listing exists (C1258). Reader told to confirm.
- Owner reports: none usable (no pattern across 3+ pages), so no insights and no Owners markup. Sew Score paused.
- Competitor pages read in full: 0 (snippets only).
