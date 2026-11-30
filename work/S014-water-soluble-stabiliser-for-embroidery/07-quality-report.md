# Quality report — S014 (Buying Guide, pack A)

File: `content/articles/water-soluble-stabiliser-for-embroidery.mdx`  ·  3770 words  ·  2026-11-30

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 62 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 10 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 6 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 3770 words, target 3600–5500 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 58 chars: Water Soluble Stabilizer for Embroidery: 10 Picks Compared |
| 18 | Meta description is 140-160 characters | **PASS** | 145 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks
- 05 Best-for reasons: **Yes** — every role is tied to a cited maker description (e.g. "Sulky describes Fabri-Solvy as a fabric-like, non-woven water-soluble stabilizer that can be hooped on its own").
- 08 Variant attribution: **Yes** — each box names the variant verified (Fabri-Solvy 19.5 in x 5 yd roll; AquaMesh 10 in x 10 yd; Floriani regular type, not fusible/tacky).
- 15 Safety claims: **Yes** — none made (septic/skin-safety statements deliberately left out).
- 16 First-hand testing: **Yes** — "We have not stitched on any of these stabilizers"; "we did not verify..." wording only.

## Unresolved / notes
- Floriani: floriani.com did not load (connection failed); Wet N Gone rests on dealer listings (Verified -- two secondary sources). `Brand URL` left empty, so no product photo is fetched for it.
- No owner Insight rows: patterns found (Sulky Q&A, craft blogs) were manufacturer staff or single-blog posts, not three independent owner pages; Reddit API credentials unavailable.
- Competitor pages: none read in full; gap list from search snippets and retailer listings.
- ComparisonTable uses only Type and Weight because the spec labels are machine-oriented; Weight is blank where the maker gives no weight.
- Slug uses British "stabiliser" (fixed by plan); body uses American "stabilizer".
- Price bands are for the featured roll size only.
