# Quality report — S018 (Informational Guide, pack C)

File: `content/articles/what-is-a-serger.mdx`  ·  5871 words  ·  2026-12-02

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 127 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 0 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 11 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 5871 words, target 5000–7300 |
| 14 | US buying sections (not required for this page type) | **SKIP** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 56 chars: What Is a Serger Machine? What It Does and How to Use It |
| 18 | Meta description is 140-160 characters | **PASS** | 147 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Auditor judgements (read from the draft)
- 05 Best-for reasons: **Yes** (no products or best-for roles on this page).
- 08 Variant attribution: **Yes** (Brother 1034D figures come only from its own product page, variant stated).
- 15 Safety claims: **Yes** (only "turn the machine off while you thread" and manual-first advice).
- 16 No implied first-hand use: **Yes** ("We have not used or tested any serger"; no ownership language).

## Notes
- Janome serging pages returned 403, so Janome facts were left out; flatlock knife-disengage and Janome tension charts appeared only in snippets and were omitted.
- Wikipedia and dealer-blog claims are corroborated by NMSU C-218, Singer and Brother US pages. No owner claims, no insight rows added.
- Pending internal links: S021, S083, S124, S127 (commented at the foot of the article).
- Revision history: cycle 1 fixed quote-pattern and "1/5" rating-pattern false positives; cycle 2 fixed curly quotes that broke MDX attributes.
