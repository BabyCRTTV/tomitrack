# All five brands · 0.4.31 · 2026-12-29

Snapshot `2026.12.29.3` contains 46,712 references, 12,565 casting or product records, 5,010 active series groups, 1,819 exact barcode links, two shared assortment codes and 19,644 photo references. Four prior series IDs are retained for compatibility. The previous release and earlier work are documented below as historical snapshots.

| Brand | New entries | Total | With photo | Years |
| --- | ---: | ---: | ---: | --- |
| Hot Wheels | 6,182 | 16,943 | 11,828 | 1968–2026 |
| Matchbox | 19,597 | 22,587 | 3,558 | 1953–2026 |
| Tomica | 1,683 | 4,314 | 1,467 | 1970–2026 |
| Tomica Limited Vintage | 25 | 1,721 | 1,644 | 2004–2026 |
| MINI GT | 1,047 | 1,147 | 1,147 | Launch years unknown |

Every year in each listed range is represented. This counts documented release references. Variants, regional packages, sets and individual pack contents have different source coverage. No year is labeled complete.

## Source and review boundaries

- The [pinned Hot Wheels data](https://github.com/rkpacheco/hotwheels-database/blob/04f57210dcba971bd9bdd8a5364493b9214c7b9c/HW_DB.json) is joined by source row to annual and specialty checklists. The 16 originals and 34 entries for 1973 are included. Names in the 1973 file were checked against Redline guides. Unresolved dates, product codes, planned releases, duplicates and conflicts are tracked in `input/history/hot-wheels.json`. Display corrections remove a trailing separator from 170 older variant names and retain the old aliases.
- [BAMCA](https://www.bamca.org/) and [Matchboyz](https://www.matchboyz.com/) support regional mainlines, specialty series and individual pack contents. Japan and worldwide numbers stay distinct. Corrections to early Superfast and Regular Wheels titles follow the exact casting rather than ambiguous cross-links. The 2026 package review adds 92 MAN numbers to existing releases. The Turf Hauler II number remains disputed. The 2005 Ford GT at 93/125 retains its original release and casting IDs, photo and search alias.
- [Takara Tomy](https://www.takaratomy.co.jp/products/tomica/new/), [TOMYTEC](https://minicar.tomytec.co.jp/) and dated collector records support new releases, retailer exclusives, first editions, sets, motorized products and the 156 numbered Tomica Limited records. The new inputs carry per-record sources, date evidence and reviewed English. Year-only evidence on 29 records is kept at that precision. No toy year comes from the vehicle name. See `input/tomica-fetch-report.json` for 53 undated products, 72 unavailable monthly pages and 67 held date listings.
- [MINI GT](https://minigt.tsm-models.com/) entries retain original item codes, Released status and product evidence. See `research/mini-gt-audit-2026-12-29.json` for reviewed listings and exclusions. Non-vehicle products and pre-orders are held. Scale is shown only when recorded. Product photography may show a sample, package or one steering option.

## Photos and preservation

Batches 018–023 add 1,047 MINI GT photos, 165 Matchbox package photos, 45 new and 1,007 existing Tomica-family photos, 11,760 Hot Wheels references and 403 historic Matchbox photos. These are attributed source links. Image rights remain with the original owners. The build validates release associations and hashes with a 500×300 minimum for these batches. Historic Matchbox proofs include variant guide and thumbnail comparisons. Lower-resolution, unavailable and ambiguous photos stay out of the active selection. Existing photos and the first 17 archives are retained.

The offline build reads `input/history/index.json`. The saved hashes in `input/history/baseline.json` protect the 0.4.30 records and presentation. Raw published IDs remain stable, and reviewed changes to existing records are applied in `releaseDetails`. The catalog index identifies additions independently of private copies. No new valuations are inferred. The separate price refresh retains its 48-hour schedule.

## Build and distribution

Run `npm run catalog:build`, `npm run check` and `npm test`. Use `readCatalog()` in `scripts/catalog-files.mjs` or `read_catalog()` in `scripts/catalog_files.py` to load the full catalog. The `catalog.json` header lists six release tables in `releases/` with counts and SHA-256 digests. The application imports the equivalent six JavaScript tables. All are installed with the service worker, Android and Electron. SQLite is still one self-contained file. Release builds need no live research access.

---

# Hot Wheels and Matchbox · 0.4.30 · 2026-12-29

Snapshot `2026.12.29.2` contains 18,178 releases, 7,000 casting or product records, 2,324 active series groups and 5,217 photo references. Four additional historical series records have no remaining releases after five cards received their confirmed series numbers. Keep the original rows unchanged. The browser and SQLite export apply `releaseDetails` to the five affected records by stable ID. The history of private collection entries stays intact.

- [Matchboyz Basic](https://www.matchboyz.com/matchbox-by-year/2026/basic) supplied the 21 additional 2026 Basic package records and the fourth Super Chase. All 125 regular numbers and four separately numbered chases now have entries. Each new image is checked against its source thumbnail and credited to the photographer.
- [WheelsDex](https://wheelsdex.com/mainline/2026/) and supplementary checklists supply 25 mainline product codes and five collector number corrections. All 250 numbers are represented by 440 separate 2026 product codes. Variants can share a number. Preserve the distinction between the two Firebirds at 249.
- [Mattel Creations](https://creations.mattel.com/collections/hot-wheels-collectors) supplied 38 collector releases, UPCs, scales and product photographs. Dates use the [Orange Track Diecast calendar](https://orangetrackdiecast.com/upcoming-sales/). The app distinguishes 35 sale dates, two sale months and one shipping month. Shared or uncertain UPCs are excluded.
- `catalog/input/mattel-refresh-2026-12-29.json` records source links, review evidence, excluded products and preservation hashes. Batch `2026-12-29-017` adds 81 release references and nine labeled same-casting references. Five previously unnumbered entries had inactive placeholders in the research queue. All previously active photos, archives and evidence remain unchanged.

These counts describe the imported lines. Other regional releases, packaging variations and specialty series remain partial. Photos require connectivity. Automatic pricing remains limited to previously reviewed Tomica and TLV products.

# Tomica and Limited Vintage · 0.4.30 · 2026-12-29

After batch 016 the catalog contained 18,093 releases, 6,958 casting or product records, 2,322 series groups and 5,127 photo references. Batch `2026-12-29-016` adds 30 Takara Tomy products and 12 TOMYTEC products with 42 source-hosted photos. Coverage remains partial.

The [October](https://www.takaratomy.co.jp/products/tomica/new/2610.htm) and [November](https://www.takaratomy.co.jp/products/tomica/new/2611.htm) announcements identify products and original images. Official store listings confirm 26 JANs and exact dates. Four retail exclusives have published dates but no reviewed JAN. The [October correction](https://www.takaratomy.co.jp/products/tomica/pdf/20261009.pdf) and [November correction](https://www.takaratomy.co.jp/products/tomica/pdf/20261110.pdf) supersede the original release dates. The first special Forester appears in the inset of the manufacturer's image. The red S660 package identifies the launch edition.

TOMYTEC detail pages confirm 12 October 2026 products with 1:64 scale and distinct JANs. The catalog preserves month precision. The fetch report moves 14 records out of the pending list, leaving 11 November TLV entries awaiting individual review, 13 December month-only entries and 34 future entries. The counts describe the tracked sources only.

`input/release-refresh-2026-12-29.json` carries the source links, monthly or detail page digests, photo verification and English text. The offline builders and tests preserve all previous releases, casting and series records, identifiers, English text and image links. Old snapshots below retain their original counts.

# MINI GT starter catalog · app 0.4.27

Add **100 official Released MINI GT product references and 100 source photos** from MINI GT / TSM-Model. This is a deliberately limited starter subset, selected from reviewed Full Collection pages 28–44, sorted by manufacturer item code. Pre-orders, non-MGT codes, Kaido House and sets are excluded. Every imported record preserves its exact published MGT code and cited product detail page; manufacturer categories and vehicle/race years remain source text. No release year is inferred from titles or filenames.

`input/mini-gt.json` contains the reviewed canonical additions, Released status, published 1:64 scale, per-product page/listing hashes, image/credit evidence and explicit date/configuration limits. Source item numbers do not imply unlisted LHD/RHD, boxed/blister or regional SKU suffixes. Exact structured color, barcode and production quantity fields remain unrecorded; MINI GT does not join the automatic pricing scope. Casting entities are product references only, with cross-edition linking deferred.

Null launch years are supported explicitly for Released MINI GT records, including an unknown-year filter and truthful detail/coverage text. SQLite releases/series/coverage year columns allow NULL only for brand mini-gt; FTS does not index NULL as a fake date. Other brands’ year validation and all existing stored values are unchanged. New private copies save a blank releaseYear in the existing v1 backup format.

Batch `2026-10-28-015` adds 100 distinct official reference photographs/content hashes (98 at 900×600, two at 1500×1000). All met the 500×300 floor without enlargement and were visually checked across five 20-image sheets. Prototype/sample and shown steering/configuration caveats are retained; original credits and uncropped source-hosted framing remain. The bundled official mark is used for the brand tile and offline navigation. Browser/Android policies allow only the manufacturer’s explicit `/upload/picfile_list/` image path. `research/mini-gt-starter-2026-10-28.json` records selection and verification.

Totals: 18,051 references / 6,925 product or casting entities / 2,317 series groups / 5,085 photos. All 17,951 older release records and 4,985 older images preserve their complete hashes, every prior archive/proof, existing identifiers, translations and price evidence. Source fetching remains outside startup and CI. Historical sections below retain their original counts.

# Reviewed new releases · app 0.4.26 · 2026-10-28

Add **31 releases and photos**: 14 Matchbox (11 2026 mainline and three Super Chase editions), plus 17 Tomica products with exact official elapsed October dates. New totals: 17,951 references (10,698 Hot Wheels / 2,968 Matchbox / 2,601 Tomica / 1,684 TLV), 4,285 English Tomica-family entries and 4,985 photo entries. All existing Matchbox rows remain illustrated. Coverage remains partial; no global completeness is asserted.

`input/release-refresh-2026-10-28.json` is reviewed incremental input with stable new IDs, source record/page hashes, exact Tomica dates, 15 official JANs, editorial English, photographer attribution and source-photo checks. Builders consume it offline. Matchboyz numbered package photos corroborate the new mainline and Super Chase references. The school-bus source says 094/120, while its package says 94/125; the discrepancy and limited correction are recorded. Existing IDs are untouched. Takara Tomy’s monthly page and official store verify the Tomica dates. Delica Mini and Premium Hiace remain excluded after postponement to November 28. Twelve current-month TLV records have month-only timing and remain pending; no dates were inferred from vehicles or announcements. Sixteen earlier withheld Tomica listings are resolved, leaving 72 date-uncertain/future listings in the fetch report.

Batch `2026-10-28-014` adds 31 native-resolution photos (14 Matchbox numbered packages, 17 Tomica product references); all meet the existing 500×300 floor. Every new image was visually reviewed, and Matchbox full-size photos match cited thumbnails. Regular and first-special F80 images come from their individual official store SKUs. All earlier 4,954 photos/proofs and thirteen archives remain unchanged. Official store image policy permits only the exact product-image path; no general browsing access was added. Catalog-only refresh: no new automatic prices, no collector data changes and no startup/CI fetching.

`tests/release-refresh.test.mjs` pins preservation of all 17,920 prior releases and 4,954 prior photos, counts, source relationships, dates, chase separation, barcode/backup behavior and endpoint policy. The original Mattel regression hash still covers the full unchanged 13,652-row published subset. Original historical sections follow.

# 2026 Matchbox photo completion · app 0.4.25

Batch `2026-10-28-013` adds **93 release-reference package photos** from Matchboyz, all at their native 600×600 resolution. All **2,954 existing Matchbox rows** now have images; all-brand coverage is **4,954**. This completes imagery for the imported Matchbox subset, not the worldwide lineup or all variants. The previous 2026 missing-photo audit is retained as historical evidence; newly reviewed independent sources resolve those gaps.

Supplemental `input/matchbox-2026-images.json` keeps exact 2026 source records/collector numbers, catalog/source names, photo IDs, photographer credit and page/photo hashes separate from canonical facts and the existing research queue. Full-size photos match their selected source thumbnails (maximum mean RGB error 3.8573/255); four contact sheets were visually reviewed against the numbered packaging. No casting substitutes, placeholders or enlargement in this batch. All 4,861 earlier images, twelve original batch archives and verification evidence remain unchanged. See `research/matchbox-2026-photo-completion-2026-10-28.json`.

Browser CSP and browser/Android image policies allow only the new explicit source photo endpoint; source fetching remains outside startup and builds. Framing, attribution, private-photo priority, collections, canonical release IDs/facts, English overlays and pricing remain unchanged. The builders validate all thirteen authorized batches and reject mismatched new photo/source evidence.

The sections below retain historical batch records and counts.

# Remaining Matchbox photo coverage · app 0.4.24

Batch `2026-10-23-012` adds **846 photo entries**: 822 release references and 24 visibly labeled casting references. Matchbox now has **2,861 photo entries**, covering all 2009–2025 rows in this partial catalog; all brands total **4,861**. The 93 2026 rows remain pending. Every one of their cited product pages was checked and had no model image; BAMCA's 2026 lineup returned 404. This is not a claim that no 2026 photos exist elsewhere, nor complete worldwide release coverage.

The batch contains 452 distinct source URLs, including 299 additional URLs; the other references correctly reuse existing, source-cited exact-variant images. Native dimensions: 450 at 600×360, one at 600×340 and one at 600×358. Ten review sheets cover every distinct batch photo. Four previously rejected pixel comparisons were confirmed manually against the cited product/package photographs; different exposure/crops explain the threshold failures, and the measured errors/source/page/product hashes remain in evidence. Eighteen generic casting-profile photos are explicitly labeled Casting reference, as are six verified same-casting replacements for unavailable exact photos. The remaining 818 entries passed the normal thumbnail match check. No photos were enlarged or synthesized.

All previous 4,015 active entries and eleven archived batches/evidence are preserved. Source attribution, uncropped framing and private-photo priority remain. Canonical facts, IDs, English, pricing and private collections are unchanged. `research/matchbox-image-completion-2026-10-23.json`, `matchbox-image-repairs-2026-10-23.json` and `matchbox-2026-photo-audit-2026-10-23.json` retain coverage and review decisions. The manual preparation tool's `--remaining` mode reviews every remaining Matchbox source row, including legitimate shared source photos, and records failures without fabricating replacements; no source fetching runs in startup or CI.

# Another 200 Matchbox photos · app 0.4.23

Active photo coverage is **4,015 entries**, including **2,015 Matchbox**. Batch `2026-10-23-011` adds 200 references from 2011–2013 with 200 distinct additional BAMCA source URLs/content hashes, no prior content overlap. Native dimensions: 199 at 600×360 and one at 600×393. No source is enlarged. All accepted photos match their cited variant thumbnails (maximum mean RGB difference 6.1543/255), and four 50-image sheets passed visual review. Four mismatched and three unavailable candidates were skipped and replaced, with evidence retained in the batch archive. All 3,815 prior entries and earlier archives/verification evidence are preserved. Attribution, uncropped framing and private-photo priority remain. Canonical facts/IDs, English, pricing, collections and logo are unchanged. Eleven authorized batches: 500, 500, 500, 500, 200, 250, 300, 140, 425, 500 and 200. Fetching stays manual, outside startup/CI.

# Another 500 Matchbox photos · app 0.4.22

Active photo coverage is **3,815 entries**, including **1,815 Matchbox**. Batch `2026-10-23-010` adds 500 references from 2013–2017 with 500 distinct new BAMCA URLs/content hashes, none matching previous content. All source photographs are 600px wide (497 at 600×360, one each at 600×342, 600×358 and 600×359), preserving their native resolution with no enlargement. All match the cited variant thumbnails (maximum accepted mean RGB difference 6.5188/255). Ten 50-image contact sheets passed visual review. One mismatched candidate was rejected and replaced; its error remains in the audit archive. All 3,315 previous entries, original archives and verification evidence are preserved. Attribution, uncropped framing, private-photo priority, canonical facts/IDs, translations, pricing and logo remain. Source fetching stays manual, outside startup/CI. Ten authorized batch sizes: 500, 500, 500, 500, 200, 250, 300, 140, 425 and 500.

# Another 425 Matchbox photos · app 0.4.21

Active photo coverage is **3,315 entries**, including **1,315 Matchbox**. Batch `2026-10-23-009` adds 425 references from 2017–2021 with 425 distinct new BAMCA URLs/content hashes, none matching prior published content. All source images decode at 600×360 and match their cited variant thumbnails (maximum mean RGB difference 6.2182/255). Nine contact sheets (eight sets of 50 and one of 25) passed visual review. No failed candidates or placeholders. All 2,890 prior entries, original archives and verification evidence are preserved. Attribution, uncropped framing and private-photo priority remain; source images load online and are not bundled. Canonical records, translations, pricing and logo are unchanged. Nine authorized batch sizes are 500, 500, 500, 500, 200, 250, 300, 140 and 425; fetching remains manual, outside startup/CI.

# Another 140 Matchbox photos · app 0.4.20

Active photo coverage is **2,890 entries**, including **890 Matchbox**. Batch `2026-10-23-008` adds 140 references from 2021–2022 with 140 distinct new BAMCA photo URLs/content hashes. Every source decodes at 600×360, matches its cited variant thumbnail (maximum mean RGB difference 6.2035/255) and passed visual review on three contact sheets. No failed candidates or placeholders. All 2,750 previous photos, original batch archives and evidence are preserved; source attribution, uncropped framing and private-photo priority remain. No source image bytes are bundled or source fetching added to startup/CI. Canonical releases, translations, pricing and company-color logo remain unchanged. Eight explicit authorized batch sizes are 500, 500, 500, 500, 200, 250, 300 and 140.

# Pink/yellow app identity and Matchbox expansion · app 0.4.19

The active image overlay now has **2,750 photo entries**, including **750 Matchbox** references. Batch `2026-10-23-007` adds 300 references from 2022–2023 with 300 distinct additional BAMCA photo URLs and 300 distinct content hashes. All sources decode at 600×360, match their cited variant thumbnails (maximum mean RGB difference 6.0942/255), and passed visual review on six 50-image contact sheets. Existing 2,450 image entries, their verification evidence, and six original archives are preserved. No placeholders, enlarged thumbnails or synthetic photographs were added. Sources remain online references with BAMCA/contributor attribution, uncropped framing and private-photo priority; photos are not bundled offline. Canonical release facts, English overlays, pricing evidence and private collections are unchanged.

The manual batch tool accepts the owner-authorized 300-entry batch and excludes previously active/repeated Matchbox source URLs. Browser/native projections and SQLite validate seven batches of 500, 500, 500, 500, 200, 250 and 300. App mark and platform icons use pink `#ed6aa7` and yellow `#ffe36b`, keeping the established T shape.

# Broader item-price evidence · app 0.4.17

Add 466 reviewed item-price listings across 350 additional references: 295 TLV and 55 mainline Tomica. The watch pool is now 511 listings across 364 references. 26 models have qualifying independent listing averages (previously nine). The owner-approved MSRP fallback remains when usable comparables are insufficient. This expands pricing evidence for existing identities; canonical release/English/photo counts are unchanged. Batch `2026-10-19-002` records all source decisions in `research/listing-expansion-2026-10-19.json` and coverage in `research/pricing-coverage-2026-10-19-002.json`. All 45 prior watches/observations/evidence are preserved. Standard mainline packaging must identify the exact full model and number; first/special/reissue generations remain separate. Source NEW year is checked when printed, and unknown catalog colors remain unknown. Original sealed blister examples join the existing boxed/unopened asking group. Scheduled pinned refresh reads at most three pages concurrently, applies history in deterministic watch order and preserves dated evidence per failure.

# Item-price audit · app 0.4.16

The owner confirmed item-price-only rolling averages and retained the MSRP annual fallback. Forty-five reviewed listing watches now cover 14 exact model references; nine currently meet the three-independent-seller threshold. Other references retain the supported fallback or remain unavailable. Source shipping/tax/checkout totals are never added. Current asks use the latest observation per listing in 30 days and one comparable per seller; historical asks have a 180-day window, with original price dates preserved when listings end. See research/pricing-coverage-2026-10-19.json for exact counts and research/listing-audit-2026-10-19.json for 70 reviewed pages and decisions. The 48-hour workflow updates known watches; discovering new listing identities remains a separate manual research/review step. No bulk-market coverage is implied.



Final owner-directed pricing method/presentation: every priced model and linked portfolio copy uses three verified recent exact-condition sales first, then at least three independent current listing sellers (30 days), then historical asks (180 days), then USD MSRP × 1.10^age. One latest observation per URL/seller; repeated polls do not inflate samples. Boxed/unopened asks share a stated group, loose stays separate, and sold condition comparisons remain exact. SQLite adds `price_listings` (17 non-FTS tables). Market Price is green and MSRP blue, both USD. All methodology, sample/range/freshness and the indicative-price explanation stay behind tap-to-open controls; marketplace/manufacturer/rate links and seller identities stay in underlying research data. No user-facing estimate label.

Reviewed listing input covers the exact yellow LV-86b with three independent boxed asks at USD 155, 95 and 170 (initial mean 140). The shared hierarchy applies to all 2,934 MSRP references; listing-specific coverage at that earlier release was one reference, not the whole catalog. Scheduled refresh validates pinned title/URL/seller/condition, active stock and matching visible/structured USD asks; ended listings deactivate without inferring a sale. Three reviewed sold observations span three products, still zero supported three-sale averages. New listing identities/transactions require review; no bulk sold-discovery feed is connected.


# Tomica-family price overlay · app 0.4.13

`input/tomica-prices.json` adds 1,254 exact-title/source-matched tax-inclusive MSRPs from 82 already-cited official Takara Tomy monthly pages (2020–2026). It preserves title/price text, page hash, source row and check date; 148 unmatched citations and zero conflicts are recorded. Older or ambiguous references remain unpriced. Manual fetching and optional-JSDOM parsing are separate from deterministic builds. All app price amounts, including MSRP, display in USD using the dated rate; original JPY amounts remain internal source evidence.

`input/tlv-prices.json` records 1,680 positive manufacturer-published Japan list prices, exact product sources, source hashes, one sparse sold listing, excluded ambiguous listings and dated ECB FX evidence. Four manufacturer zero prices are excluded. MSRP is as observed, not necessarily original launch MSRP. Canonical release IDs/Japanese facts are unchanged. `scripts/import-tlv-prices.py` manually processes saved source evidence; `scripts/build-prices.mjs` validates and generates browser/native JSON/modules without network access. Sold evidence may be appended only after exact variant, condition, single item, final price, currency and date review. eBay's restricted Marketplace Insights feed is not connected; public sold search required CAPTCHA and was not bypassed.

`input/price-sales-review.json` adds two reviewed exact-variant USD eBay observations and records rejected Mercari, Catawiki and other eBay candidates. Original UTC dates, page hashes and review notes are retained; no sold-count multiplication. Total three observations across different releases still yields zero supported comparable-sale averages. MSRP controls are blue; value controls remain green in both themes.


Public pricing refresh runs on a separate GitHub Actions schedule targeting every 48 hours (elapsed-time gating across month boundaries; scheduler delays are possible). It refreshes dated ECB USD conversion and exact known manufacturer evidence; changed/ambiguous Tomica pages retain prior evidence pending review. It does not infer new sales from retail stock or sold counters. The app checks the published snapshot every 48 hours while online/on resume, persists its last successful check, and backs off six hours after failure. Manual Sync price data remains available. New independent sold observations still require verifiable variant, condition, final price and exact date; no bulk eBay/Mercari feed is connected. Private collections never leave the device. Price-only snapshot refreshes redeploy Pages without repackaging installers; installed apps download the new overlay.

Require at least 3 distinct confirmed USD observations per exact variant/condition over 180 days, excluding shipping/tax, hidden Best Offers and retail asks. Remove 1.5-IQR outliers with at least 5 observations. Otherwise the owner's rule is MSRP in JPY × (ECB USD/EUR ÷ JPY/EUR) × 1.10^(current UTC year − catalog release year), floored at zero years. Clearly label formula estimates; no condition adjustment or guaranteed appreciation is claimed. Keep dated conversion and method details visible on tap; source links remain internal and unknown MSRP unavailable. `pricing-core.js` supplies shared validation/calculation; tests use synthetic transactions only as fixtures, never published sales.

Price sync fetches only the official Pages JSON, rejects invalid/older/oversized/redirected data, and persists public cache before activating it. Manual per-copy fallback and paid values are not rewritten. SQLite adds release_msrp, price_sales and pricing_metadata alongside existing tables.

# English and image presentation · app 0.4.10

All 4,268 current Tomica-family release references have editorial English display names, colors and series. The original Japanese catalog facts and IDs remain unchanged and searchable. These are collector-facing translations, not official manufacturer translations. `input/tomica-english-glossary.json` and `input/tomica-english.json` are reviewed inputs; `input/tomica-translation-review.json` must be empty for publication. A display overlay avoids rewriting existing private collections.

The active selection now contains **2,450 photo entries**: 441 Tomica, 1,559 Limited Vintage-family and 450 Matchbox references. The first four batches contain 500 Tomica-family entries each; the fifth adds 200 Matchbox releases from 2025 and the sixth adds 250 from 2023–2025. Matchbox uses BAMCA's larger 600×360 variant photographs rather than the 200×120 source thumbnails, with a pixel comparison against the cited variant image and a full visual review. `input/catalog-image-overrides.json` records only these reviewed higher-resolution URLs; the original research queue and product citations remain intact. Source rights and photographer credits remain with BAMCA and its contributors, linked per release. `input/catalog-image-batches/` preserves every reviewed batch, including the byte-identical first manifest. `input/catalog-image-batch.json` records the cumulative selection and image verification; `input/catalog-images.json` retains **15,519 source-linked candidates** for later batches. Source rows/official product IDs or matching product captions establish the reference. A source photo can still show a different decoration, package or angle; casting references are explicitly labeled. Missing images have a readable placeholder. Every active photo has an attribution link. Wiki text licensing does not establish image rights. Original image rights remain with their owners; no bulk reuse license is asserted and image bytes are not bundled.

Images load online from source hosts, retain their available resolution, and use uncropped 4:3 framing. Photos in an installed app are not guaranteed offline. Private photos always override catalog references. The public SQLite export includes separate English and active-image tables and indexes English/Japanese text without changing canonical release facts.

Run `python3 scripts/prepare-catalog-image-batch.py --batch-id YYYY-MM-DD-NNN --brand tomica-family --size 500` (or `--brand matchbox --size 250`) manually only for an authorized next batch (existing IDs are excluded, successful verification is reused and known placeholder hashes are rejected), then `npm run catalog:build`, `npm run check` and `npm test`. Fetching/translation never runs during ordinary builds or startup. The following sections retain historical catalog provenance and limitations.

# TomiTrack public release catalog

Snapshot `2026.10.16.3` contains **17,920 public references**, **6,807 casting entities**, and **2,311 yearly series**. Hot Wheels: 10,698; Matchbox: 2,954; Tomica: 2,584; Tomica Limited Vintage family: 1,684. All coverage is partial; entity counts are conservative reference links, not an authoritative count of tooling. No private collector data appears here.

## Tomica history and provenance

Tomica records span 1970–2026. Historical numbered editions and selected Foreign, Premium, Dream and international references are attributed to the CarLove collector-maintained number/edition list. These are explicitly collector references, not manufacturer verification. Official Takara Tomy monthly pages supply 2020–2026 announcements, including retailer exclusives, character releases, gift sets and separately categorized playsets. Official TOMYTEC product records supply Limited Vintage, Neo, 43 and related special families from 2004 onward. Every row retains source references; `input/tomica-sources.json` retains refreshed retrieval hashes. The reviewed normalized Tomica inputs were recovered from the hash-verified catalog blob after the interrupted workspace expired. No source images, prices or descriptive prose are copied. Original source content retains its owners’ rights; no Creative Commons license is asserted for these Japanese sources.

Names are retained in Japanese with NFKC width/punctuation normalization. `input/tomica-search-aliases.json` is an editorial search lexicon, not official translations. Exact colors are populated only for recognizable published parenthesized colors. Dates are toy release dates, never the vehicle model year. Official JAN-13 values are taken from the product catalog’s `jancode` identifiers, check-digit validated, and linked to the corresponding official product. There are 1,677 such JAN links, five existing Mattel release UPCs, and two shared assortment codes. Confirm packaging variants before saving. Listed scale is copied only when explicitly supplied by TOMYTEC.

All 13,652 recovered Hot Wheels/Matchbox records, IDs and metadata are protected by a full-subset hash test. Established ASCII identity normalization is frozen independently from the new Unicode search normalization. Tomica casting links use historical series/edition identities or official family/code links. Different source spellings and uncertain cross-family identities remain separate. Official matched historical editions merge references; uncertain duplicates are deliberately not merged. No private stored copy is rewritten when the public catalog changes.

## Explicit research gaps

`input/tomica-fetch-report.json` retains **283 undated products**, including Tomica Limited references; these are not assigned invented years or imported as dated releases. **72 official monthly URLs for 2014–2019 return 404**; their absence does not prove no products existed. **88 future or date-uncertain listings** are withheld. If only a month is provided, that month must have fully elapsed by the 2026-10-16 cutoff, preventing unconfirmed October products from appearing as released. Collector-only current-year rows require dated manufacturer corroboration. Manufacturer catalog/announcement facts still do not prove retail availability.

Next research: recover dated Tomica Limited (2001–2013) evidence, review image-based official historical archives, expand 1970–2019 variants and commemoratives, reconcile collector/manufacturer name differences, and verify barcode/package assignments. Family/annual counts describe imported evidence only. No range is marked complete.

Run `npm run catalog:fetch:tomica` manually to refresh the 84 public evidence snapshots. The fetcher uses at most three concurrent requests and fails on network/parser errors before replacing its output. It refreshes evidence only; reviewed normalized identities are never overwritten. Add/correct facts in `input/tomica.json` after reviewing new evidence; it contains the source-tagged normalized releases, castings, series and JAN links recovered from catalog blob 7ac10c4dcd46af7362847bee5d891983518d06d9. It does not run during startup or CI builds. `scripts/build-tomica.mjs` adds reviewed input facts to the established catalog, `npm run catalog:build` regenerates web/JSON/SQLite projections, and `npm test` checks multilingual search, identifiers, data preservation and SQLite. SQLite now has additive aliases/release_date/scale columns and alias full-text search; this downloadable public catalog is independent of private IndexedDB collection storage.

Sources:

- https://www.takaratomy.co.jp/products/tomica/new/
- https://minicar.tomytec.co.jp/product/
- https://sakuyaminicarjp.crayonsite.com/p/2/

## Existing Hot Wheels and Matchbox catalog documentation


This is a growing, interconnected reference catalog for Hot Wheels and Matchbox releases from 2009 onward. Snapshot `2026.10.16.2` contains **13,652 release records**, **3,296 casting records** and **2,044 yearly series records**. There are 10,698 Hot Wheels records and 2,954 Matchbox records, with entries in every year from 2009 through 2026. These are imported reference counts, not a complete production census.

## 2009–2013 extension · app 0.3.1

Added 3,487 release references: 2,428 Hot Wheels and 1,059 Matchbox. The 10,165 previously published release records and their IDs remain byte-for-byte equivalent after JSON serialization; saved collection links need no migration. Established casting names stay first in import order. Historical aliases and MAN links connect older releases to later ones.

| Year | Hot Wheels added | Matchbox added |
| --- | ---: | ---: |
| 2009 | 392 | 258 |
| 2010 | 483 | 234 |
| 2011 | 459 | 226 |
| 2012 | 502 | 210 |
| 2013 | 592 | 131 |

The same pinned Hot Wheels snapshots supply 2009–2013 release facts; 1,650 older series-position input references were reviewed through the existing year/SKU agreement rule. No 2013 position group met that rule, so those positions remain unrecorded. BAMCA's ten historical US/International annual pages provide Matchbox names, MANs, regional numbers and variant facts. Older themed headers are retained as mainline series (for example, Heritage Classics and Emergency Response), rather than treating every row as the first theme in its table. Regional numbering or series references may produce separate rows for the same casting and decoration. These are reference counts, not unique manufacturing variants. Multipack contents and other ranges are still incomplete; this extension adds no release-specific UPC evidence.

## Relationships

Brands → castings → releases; brands/year/category → series → releases; sources → release citations; identifiers ↔ releases. Assortment barcodes are a separate relationship to a brand and category, never fabricated as unique release identifiers. Matchbox MAN IDs link known castings across years. Hot Wheels casting names are conservatively normalized; aliases preserve source naming. The 93 imported 2026 Matchbox positions currently have provisional casting records because their MAN numbers are not supplied by the source.

A release's identity is independent of a collector's owned copy. Collection records keep `catalogReleaseId`, `catalogCastingId`, release year, product code, collector number, series position, MAN number and optional UPC alongside the collector's own condition, photo, quantity, prices and notes. Saving edits and backups preserves those links. Existing v1 backups remain compatible. Snapshot values stay with the owned item even if a future catalog changes. When correcting an established identity in future, retain an alias/migration mapping instead of silently reassigning existing IDs.

## Search and categories

The installed apps load the public snapshot offline. Pages loads the same data and caches it for offline use once the service worker finishes. Names, aliases, brand, release year, series names, series positions, collector numbers, toy/product codes, MAN numbers and known UPC/EAN codes are searchable. Filters cover brand, year, category, series and ownership. Results are paginated to keep phones responsive. Categories currently include Mainline, Premium, Silver Series, Themed, Moving Parts, Collectors and Promotional.

UPC/EAN/GTIN lookups validate check digits and normalize equivalent leading-zero representations to GTIN-14. Five retailer-linked UPCs identify specifically cited 2020 Fast & Furious releases. Two common basic-car assortment codes return a range of candidates with an explicit shared-barcode notice. This is not comprehensive barcode coverage, optical barcode scanning or unique identification of every package. Unlinked codes can be kept on a collector's own record. Queries never leave the device.

## Coverage and limits

`import-report.json` records counts by brand/year, duplicate references merged and rejected input. Every imported year is explicitly `partial`. Some Hot Wheels colors, yearly series positions, packaging regions, card variants, castings/retools, retailer exclusives, multipacks and special editions are absent. Matchbox currently covers basic lineups, selected Moving Parts/Collectors/promotional records and 93 listed 2026 basic positions; additional ranges and casting links remain to be reviewed. Blank fields mean unknown. The catalog does not infer scale from a brand, generate UPCs, invent current values or treat advance listings as proof an item reached retail.

The source snapshot has known quality limitations. One malformed Hot Wheels row (`name: None`, product field containing a casting name) was rejected. 2,110 duplicate references were merged. Cross-source series-position enrichment is restricted to older row groups with at least 75% agreement by SKU with one known annual list, then requires an exact year/SKU match for each field. A repeated older 2020 group is deduplicated. Imported facts are references for the collector to check against packaging, not manufacturer verification.

## Files and build

- `input/`: trimmed factual inputs, curated barcode evidence and source hashes. No source photos or article descriptions.
- `catalog.json`: normalized public relational projection.
- `../web/app/catalog/data.js`: identical generated projection for browser, sandboxed Electron and Android WebView modules.
- `../web/app/catalog.js`: pure catalog indexing/search and GTIN validation.
- `../web/app/catalog-ui.js`: release browsing, linked details, coverage and collection-entry controls.
- `../scripts/build-catalog-db.py`: creates `artifacts/TomiTrack-catalog.sqlite` with foreign keys, indexes, FTS5, citations and coverage.

Run `npm run catalog:build` after a reviewed input change. Run `npm test` and `npm run check`. The release workflow publishes the SQLite catalog alongside the APK and EXE and includes it in SHA256SUMS. SQLite is a public catalog only, with no collector/account data.

For a manual source refresh, install `python3 -m pip install -r catalog/requirements.txt`, then run `npm run catalog:fetch`. The pinned Hot Wheels source revisions are intentional; update them only after review. Network fetching is excluded from app startup, tests and normal release builds. The fetcher uses cached responses, a maximum of three concurrent requests and checks the year/title. Inspect the input diff and attribution, bump the catalog snapshot version, rebuild, review counts and then publish. It never publishes automatically. Source availability and formats can change; failed or empty fetches must be resolved before replacing the published snapshot.

The current shared catalog is versioned with the application. Live cloud catalog moderation and independent catalog updates are future work; no database provider was activated by this change.

## Sources, attribution and reuse

Hot Wheels factual rows originate in Hot Wheels Wiki contributor tables, accessed through the rkpacheco/hotwheels-database snapshot at commit `04f57210dcba971bd9bdd8a5364493b9214c7b9c` (July 15, 2026). Series positions originate in the pvwnthem/Hotwheels-Data snapshot at `f8129cca1b34ad33a893d93ecfb0e5c0297eefe5` (December 25, 2022). Fandom's text license is Creative Commons Attribution-ShareAlike 3.0; the adapted Wiki-derived portion is distributed under those terms. Attribute Hot Wheels Wiki contributors and the cited snapshots, link the source/license and identify normalization and linking changes. Do not infer image rights from the text license. No source photos or article prose are bundled. Source array positions refer to the original pinned array.

- Hot Wheels Wiki: https://hotwheels.fandom.com/
- Snapshot: https://github.com/rkpacheco/hotwheels-database/tree/04f57210dcba971bd9bdd8a5364493b9214c7b9c
- Series positions: https://github.com/pvwnthem/Hotwheels-Data/tree/f8129cca1b34ad33a893d93ecfb0e5c0297eefe5
- Fandom licensing: https://www.fandom.com/licensing
- CC BY-SA 3.0: https://creativecommons.org/licenses/by-sa/3.0/

Matchbox factual lineup identities, MAN numbers, variant facts and regional references are credited to BAMCA and its contributors, including Dean Dierschow, Charlie Mack, David Tilley, Christian Falkensteiner, John Nijhuis, Marcel Colijn and Scott Mace. Public HTML lineup references were used because the provided JSON export omits or mismatches some mainline sections. Site photos, design and editorial prose are excluded. This does not assert that BAMCA grants a Creative Commons license; its images and other original content retain their owners' rights.

- BAMCA: https://www.bamca.org/database.php
- Credits: https://www.bamca.org/pages/about.php

2026 Matchbox numbered product identities are attributed to JamesDiecast.com's Basic tracker, page updated September 9, 2026. Only listed numbered positions were imported; unconfirmed placeholders and chase sections were excluded. No photos, design or editorial text were copied. No Creative Commons license is asserted for that source's original content.

- https://jamesdiecast.com/matchbox/basic/tracker/

UPC facts are separately cited to Entertainment Earth's 2020 Fast & Furious Wave 5 case listing, its Matchbox basic assortment listing and NDA Toys' basic Hot Wheels assortment listing. Their original product descriptions and photos are not reproduced. Source URLs and evidence notes are retained for every barcode in `input/barcodes.json` and the runtime catalog. No affiliation or endorsement by any source or Mattel is implied.
