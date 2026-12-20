# Quality report — S070 (Comparison, pack V)

File: `content/articles/singer-4411-vs-4423.mdx`  ·  3589 words  ·  2026-12-20

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 95 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 2 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 17 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 3589 words, target 3400–4900 |
| 14 | Price/value, warranty/service and availability sections present | **PASS** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 53 chars: Singer 4411 vs 4423: Which Heavy Duty Machine to Buy? |
| 18 | Meta description is 140-160 characters | **PASS** | 157 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks (auditor judgement)
- 05 Best-for reasons: **Yes** — each role is tied to a cited feature (threader C0024/C0244, buttonholes C0023/C0238, stitches C0021/C0237).
- 08 Variant attribution: **Yes** — 4411 and 4423 figures cite their own claim IDs; weight left out because Singer's pages show no unit.
- 15 Safety claims: **Yes** — none made.
- 16 No implied first-hand use: **Yes** — "research-based, we did not buy, own or test either machine" is stated in the intro and research section.

## Notes and unresolved items
- 4411 owner patterns: only isolated single-source items found (R0036-R0039, isolated, not used). Article says so plainly.
- Reddit API unavailable (no credentials). Singer product page returned 429 once, then loaded after a 60 s wait.
- Singer's 4411 page now shows up to 25 years limited warranty; older ledger row C0245 (lifetime on frame) is superseded by C1682.
- Competitor comparison blogs disagree on the 4411 threader; resolved from Singer's page and manual.
- Manual PDF for 4411 is an image-only scan; read visually from page images.
