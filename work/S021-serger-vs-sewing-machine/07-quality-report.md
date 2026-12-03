# Quality report — S021 (Comparison, pack V)

File: `content/articles/serger-vs-sewing-machine.mdx`  ·  4393 words  ·  2026-12-03

| # | Check | Result | Detail |
|---|---|---|---|
| 01 | Specification sentences carry a Claim ID | **PASS** | 96 citation(s) |
| 02 | Every Claim ID resolves to a sourced ledger row | **PASS** |  |
| 03 | No Conflict or Unverified claim is cited | **PASS** |  |
| 04 | No forbidden phrase | **PASS** |  |
| 05 | Every 'best for' role has an evidence-based reason in its section | **MODEL** | auditor agent |
| 06 | No star rating, review count or quoted customer review | **PASS** |  |
| 07 | Owner-experience statements map to a recurring/dominant Insight ID | **PASS** |  |
| 08 | No specification attributed to the wrong variant | **MODEL** | auditor agent |
| 09 | Product boxes, frontmatter products and the product ledger agree | **PASS** | 0 products |
| 10 | Every internal link targets a published page, hub, tool or site page | **PASS** | 13 link(s) |
| 11 | Body links out only to reference works; Amazon only through components | **PASS** | 0 reference link(s) |
| 12 | No live-style exact price in body text | **PASS** |  |
| 13 | Word count inside target range | **PASS** | 4393 words, target 4300–6200 |
| 14 | US buying sections (not required for this page type) | **SKIP** |  |
| 15 | No safety/health claim without adequate support | **MODEL** | auditor agent |
| 16 | No first-hand testing, ownership or measurement implied | **MODEL** | auditor agent |
| 17 | SEO title is 50-60 characters with no brand suffix | **PASS** | 50 chars: Serger vs Sewing Machine: Which Do You Need First? |
| 18 | Meta description is 140-160 characters | **PASS** | 155 chars |
| 19 | Nothing from another site (no £, UK, Amazon.co.uk, 3D printing) | **PASS** |  |
| — | Structure: status, pageId, template, products, verdict, faq, research note | **PASS** |  |

**Script verdict: PASS** — 0 failing, 4 handed to the auditor agent.

## Model checks (auditor judgement)
- 05 Best-for reasons: **Yes** — no ranked products; the two BuySkip blocks give sourced reasons (C0491, C0494, C0482).
- 08 Variant attribution: **Yes** — the only model named is the Brother 1034D (C0478, C0489), cited as an example.
- 15 Safety claims: **Yes** — none made.
- 16 No implied first-hand use: **Yes** — "This comparison is research-based. We did not use or test either kind of machine." The situations section is labelled as made-up examples.

## Notes
- Comparison of machine types, so no product rows were added and no owner insights were collected (no `<Owners>` used; stated on the page).
- New claims C0490–C0501. C0497–C0501 come from a single US dealer blog and are marked Inference and presented as dealer advice.
- Kentucky Extension FCS2-802 is the source for the 600 vs 1,700 stitches per minute figures (general, not model specs).
- Blocked: Brother US product page returned 403 to curl this run; Brother 1034D facts reuse S018 ledger rows (C0476-C0478, C0489).
- Pending links: S083, S124, S127 (not yet published).
