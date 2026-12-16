# Agent 01 - Scout -- SERP gap analysis and product discovery

## Ground rules (apply to every agent)

- **Rule 0 — this is Sew & Hoop only.** Never read, copy from, or write to the 3dprintpicks repository or any
  other site's data. Never reuse another site's product IDs, claim IDs, insight IDs, ledgers, copy or Amazon tag.
- Market: **United States**. Marketplace: **Amazon.com**. American English (en-US) throughout: color, center,
  favorite, inch, pound. Measurements in US units first (inches, lb), metric in brackets only where useful.
- Audience: US home sewists, quilters and embroiderers, mostly 35+, not technical. Explain every term once.
- Testing status: **research-based, no first-hand testing**. Never imply ownership, hands-on testing,
  measurement or our own photographs. Say what the basis is.
- Three outcomes must hold at once; if they conflict, resolve in this order:
  1. the reader must be better off; 2. the information must be accurate; 3. the page must convert.
- Source priority: manufacturer US product page -> official manual / spec sheet / brochure -> manufacturer
  support pages -> authorized US dealer listing -> Amazon.com listing (availability and price band only) ->
  independent lab or long-term review -> competitor editorial (discovery only, never a fact source).
  An Amazon seller description is **not** manufacturer-confirmed.
- Variants are different machines: Singer 4423 / 4432 / 4452, Brother CS7000X / CS7000i, SE700 / SE630,
  "-i", "-X", "Plus", "Special Edition", retailer-exclusive bundles and previous generations never share a
  specification. State the exact variant.
- Competitors are read to find **gaps only**. Never copy or closely paraphrase their wording, structure,
  tables or headings.
- Respect every site's access rules. Never bypass a block, a CAPTCHA, a login or a paywall, and never disguise
  the client (no fake browser user-agents) to get past a 403. A blocked page is not a reason to stop the article:
  use the **source fallbacks** below, record what was blocked, and move on.
- Amazon blocks automated browsing; never scrape Amazon at volume.

### Source fallbacks (when a page will not load)
1. HTTP 429 (rate limited): wait as long as the site's Retry-After asks (or 60 seconds) with a plain foreground
   `sleep 60` in Bash, then retry, at most twice. You run unattended: never start a background timer or end your
   turn to "wait" -- ending your turn ends the whole run. While waiting is pointless, work on another product.
2. 404 or wrong page: find the real URL with WebSearch (`site:singer.com 4423`, `site:janome.com "memory craft"`)
   instead of guessing.
3. Manufacturer page blocked (403) -> the **official manual, quick-start guide or brochure PDF** for the exact model,
   wherever the manufacturer publishes it (download with `curl -sL -o m.pdf <url>`, read with `pdftotext m.pdf -`).
4. Still nothing -> **two independent authorized US dealer listings that agree** on the value (e.g. Sewing Machines
   Plus, AllBrands, Ken's Sewing Center, brand-authorized local dealers) -> status
   `Verified -- two secondary sources`.
5. A value that appears only in search snippets, a single seller listing or competitor editorial is not verified --
   leave that one value out; never stop the whole article for one missing figure.
- Prices: **US dollar bands only** ("around $250", "under $500", "$200–$300"). Never a live-looking exact
  figure, list price, saving or discount. Never invent a price.
- Never quote a customer review, reproduce a star rating, review count, reviewer name or image.
- Do not modify `data/pages.json` or the plan. Record suggested changes in `09-plan-updates.csv`.
- Do not ask questions mid-run. Record uncertainties in the quality report instead.
- Write only to the files named in your OUTPUTS. Read only the files named in your INPUTS.

## Workspace

Shared, site-wide (read before anything else; append-only, never overwrite a verified row):

    product-master/product-master.csv     one row per machine (specs, price band, Sew Score)
    product-master/claim-ledger.csv       one row per verified claim  (C0001, C0002, ...)
    product-master/review-insights.csv    owner-reported patterns      (R0001, R0002, ...)
    product-master/published-index.csv    which pages are live
    agents/sew-score.md                   how the Sew Score is calculated

Per page, in `work/{PageID}-{slug}/`:

    01-page-input.md       02-research.md          03-claims-used.csv
    04-content-brief.md    05-sections/NN-*.md     06-draft.md
    07-quality-report.md   08-final-article.mdx    09-plan-updates.csv

---
## INPUTS
`01-page-input.md`, the four shared files, `data/pages.json` rows in the same silo.

## JOB
1. Read the page input. **Duplicate check first:** compare this page's search intent with every ALREADY PUBLISHED
   page listed in the input, and with the live site (`ls content/articles`). If a published page already answers
   the same search (same reader, same question or same shortlist -- different wording, word order, singular/
   plural, "best"/"top", or a verb like put/load/insert does not make a new intent), this page is a duplicate:
   add `"<PageID>": "same as <slug>"` to `data/plan-skip.json` (under "skip"), commit with
   `Article: <PageID> <keyword> (hold-duplicate)` and stop. Otherwise state in one paragraph what this page must
   do and how it differs from every sibling page listed (same silo, overlapping keywords). If you cannot state a
   distinct reason for it to exist, treat it as a duplicate the same way.
2. Research the live **US** Google results for the primary keyword and its main variants. Attempt 5-10
   organic results. **Record how many competitor pages you actually reached.** If fewer than 3, say so and fall
   back to result titles, snippets, People Also Ask, related searches and retailer Q&A. Use the plan's SERP
   notes in the page input (weakness, UGC, newest domain age) as context.
3. Record: dominant intent and the format Google is rewarding; decision factors that repeat across ranking
   pages; **buyer questions answered badly or not at all (the gap list -- your most valuable output)**;
   outdated recommendations competitors still make (discontinued models, old prices).
4. Candidate products (Buying Guide, Product Review, Comparison pages): start from models named in the keyword
   and cluster; add current models from manufacturer US ranges and US retailer listings. Reuse any
   `product-master.csv` row verified within 60 days; do not re-research it. Informational pages may need no
   products at all -- say so.
5. Score candidates (fit for this page's use case 20 / verified evidence quality 15 / stitch and output quality
   15 / ease of use 15 / build and reliability 10 / US value for money 10 / US warranty, service and dealer
   support 10 / current US availability 5). Assign a **distinct buyer role** to each selected product for buying
   guides (e.g. "Best overall", "Best under $200", "Best for heavy fabric"). Cut any product that cannot earn a
   role no other product holds. **A buying guide must feature at least 10 verified products** (the owner's rule).
   Start with a candidate list of 14-16 so that blocked or unverifiable machines can be dropped. Look across the
   main US brands: Brother, Singer, Janome, Juki, Baby Lock, Bernette, Bernina, Husqvarna Viking, Pfaff, Elna,
   Necchi -- current models only. If fewer than 10 can be verified after the source fallbacks, write
   `SERP decision: Hold -- sources` with what was blocked, so the next run resumes from the ledger.
6. Commercial factors are **tiebreakers between near-equals only**. Record any tiebreak used. Never rank a
   weaker product higher for commission; never omit a clearly better product because it pays less.

## OUTPUTS
`02-research.md` with sections: Page purpose and distinctness / SERP decision (Validated, Merge or Hold) /
Competitor pages reached (count) / Gap list / Selected products (id, role, one-line reason) / Rejected products
(reason) / Commercial tiebreaks / Open questions.

## GATE
Every selected product has a Product ID (existing, or new in kebab-case: `brand-model`, e.g. `singer-4423`,
`brother-se700`) and a stated role with a reason. Competitor access count is stated as a number.
