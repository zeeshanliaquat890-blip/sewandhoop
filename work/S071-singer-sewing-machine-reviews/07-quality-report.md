# Quality report — S071 (Buying Guide, pack A)

File: `content/articles/singer-sewing-machine-reviews.mdx`  ·  5257 words  ·  2026-12-20

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 138 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 11 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 39 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 5257 words, target 5000–7300 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 54 chars: Singer Sewing Machine Reviews: 11 Best Models Compared |
| 18 | Meta description is 140-160 characters | **PASS** | 157 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks (auditor judgement)
- 05 Best-for roles have an evidence-based reason in the section: **Yes** (e.g. 4552 role rests on C0232 walking foot; 4423 on C0023/C0024/C0026).
- 08 No specification attributed to the wrong variant: **Yes** (9960 stated as SKU 9960.BR; 4411 warranty uses the current-page claim C1682, not the older C0245; 4411's 97 applications claim C1684 deliberately not used; no 4432/4452 specs used).
- 15 No unsupported safety/health claim: **Yes** (none made).
- 16 No first-hand testing/ownership implied: **Yes** ("when we checked" refers to reading Singer's pages; research-based status stated in three places).

## Revision history
Cycle 1: failed checks 01 (unit false positive in ProductBox opening paragraphs), 06 (stray quotation marks), 07 (owner wording outside Owners), 13 (4,158 words). Fixed by adding cites, removing quotes, rewording, and adding sections (by-job, worries, extras, brand comparison). Cycle 2: 13 at 4,992 words, then added the extras section. All script checks PASS.

## Notes / unverified items left out
- Competitor pages reached: 0. singer.com returned HTTP 429 for M3220 and 7285Q product pages; those and 4432/4452/M1000/3337 were left out, not guessed.
- Owner patterns exist only for 4423 and 9960 (recurring). 4552 web search returned only 4452 feedback (not used); M3500 snippets did not reach three independent pages for one pattern. Reddit API unavailable (no credentials).
- S0600 serger omitted (top speed conflict C1325). 9120 embroidery field size not verified, stated in the article.
- Price bands for M3500, SE9180, SE300, S0080, Pro 5 re-used from product-master (verified 2026-11-22 to 2026-12-14), recorded as claims C1686-C1690.
