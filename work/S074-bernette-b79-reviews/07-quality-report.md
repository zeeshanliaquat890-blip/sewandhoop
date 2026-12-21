# Quality report — S074 (Product Review, pack B)

File: `content/articles/bernette-b79-reviews.mdx`  ·  2027 words  ·  2026-12-21

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 60 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 1 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 16 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 2027 words, target 2000–2900 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 57 chars: bernette b79 Reviews: Sewing and Embroidery Pros and Cons |
| 18 | Meta description is 140-160 characters | **PASS** | 148 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Auditor model checks
- 05 Best-for reasons: **Yes** — the role is backed by the 10.2 x 6.3 in field (C1163) and Dual Feed (C1743).
- 08 Variant attribution: **Yes** — b79 claims only; b77 and b70 DECO claims are in the alternatives section and named.
- 15 Safety claims: **Yes** — none made.
- 16 No implied first-hand use: **Yes** — "We have not sewn or embroidered on this machine."

## Notes
- Left out (unverified/conflicting): buttonhole count (C1169), alphabet count (C1752), stitch sub-groups, weight, warranty terms, dealer-quoted warranty terms.
- Owner insights R0040-R0042 are isolated; no `<Owners>` used. Reddit API unavailable; seekatesew and teachyoutosew returned 403.
