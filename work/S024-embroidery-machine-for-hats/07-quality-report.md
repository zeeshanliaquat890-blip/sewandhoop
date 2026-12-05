# Quality report — S024 (Buying Guide, pack A)

File: `content/articles/embroidery-machine-for-hats.mdx`  ·  4169 words  ·  2026-12-05

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 141 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 10 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 8 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 4169 words, target 4100–6000 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 54 chars: Embroidery Machine for Hats: 10 Cap-Ready Picks (2026) |
| 18 | Meta description is 140-160 characters | **PASS** | 148 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks (auditor judgement)
- 05 Best-for reasons: **Yes**. e.g. EM-1010 "lists it as part of the package" (C0546); PRS100 is lowest band with cap-frame capability (C0394, C0608).
- 08 Variant attribution: **Yes**. Each ledger row names the exact variant. Barudan figures come from a page covering the KT single-head family; the article says so ("on its KT single-head machines"), and only the XL2 cap arm is attributed to the XL2.
- 15 Safety claims: **Yes**. None made.
- 16 No implied first-hand use: **Yes**. "We have not stitched on any machine here"; research-basis stated in methodology and closing section.

## Notes and unresolved items
- Dropped for unverifiable US warranty: Janome MB-7 / MB-4S (dealer text conflicts: 25-year vs 1-year; janome.com returned 403), Melco EMT16X (cap specs verified from brochure; warranty term unreachable). Ricoma Swift 2 skipped (stale pre-order date). Brother PR1055X / PR1050X discontinued.
- No owner-pattern reached three independent pages (Reddit API unavailable); no `<Owners>` blocks and no insight rows added.
- Competitor access: 0 pages read in full (snippets only).
- Valiant warranty rests on a Baby Lock spec sheet hosted by a dealer plus one dealer listing; Valiant, Venture 2, PR680W prices rest on one or two dealer listings (Venture 2: two). Ricoma bands span sale and regular prices.
- Ricoma, Baby Lock and Barudan are not normally sold on Amazon.com; the template's "Check price" buttons run an Amazon search. Article tells readers so. Owner may want to hide those buttons for these products.
- Product images: Brand URL is set for every row; `fetch_brand_images.py` runs in the workflow.
