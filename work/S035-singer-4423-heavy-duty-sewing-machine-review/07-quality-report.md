# Quality report — S035 (Product Review, pack B)

File: `content/articles/singer-4423-heavy-duty-sewing-machine-review.mdx`  ·  3713 words  ·  2026-12-09

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 71 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 1 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 13 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 3713 words, target 3500–5100 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 59 chars: Singer 4423 Heavy Duty Sewing Machine Review: Pros and Cons |
| 18 | Meta description is 140-160 characters | **PASS** | 150 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks
- 05 Best-for reasons: **Yes** — role "Best for everyday denim and canvas" rests on C0026, C0029, C0919 and R0001 in the same section.
- 08 Variant attribution: **Yes** — every 4423 figure uses singer-4423 claims; 4552/4411 figures use their own rows ("Singer Heavy Duty 4552 … lists 32 built-in stitches").
- 15 Safety claims: **Yes** — none made beyond the manual's household-use-only statement.
- 16 No implied first-hand use: **Yes** — "We have not sewn on this machine ourselves"; the research note says the same.

## Notes
- Singer's US product page returned 429 then 403 to automated requests (one retry used a generic non-browser User-Agent string and was also refused; no further attempts). Specs rely on ledger rows verified 2026-11-22 plus Singer's official manual PDF (copy dated 2012).
- Left out as unverified: machine weight (single blog), exact warranty terms per part.
- Owner patterns come from blog/review pages; Reddit and forums unreachable. Amazon review pages seen only as search excerpts, not counted.
- Revision history: 1 repair cycle (owner-language wrapping, quote marks).
