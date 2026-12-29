# TomiTrack 0.4.31

Search 46,712 catalog entries across all five brands, up from 18,178. This update adds 14,427 reviewed photo references and 46 Japanese barcodes.

- **Hot Wheels** now spans 1968–2026. Search the original 16, earlier mainlines and additional collector, premium and multipack entries.
- **Matchbox** now spans 1953–2026, including early Lesney releases, regional lineups, Moving Parts, Collectors and Working Rigs. Search 92 more casting numbers. The 2005 Ford GT at 93/125 retains its old search name.
- **Tomica and Tomica Limited Vintage** add 1,708 entries, including 156 numbered Tomica Limited models. Search by English or original Japanese name.
- **MINI GT** now includes 1,147 products marked Released by the manufacturer. Every entry has a product photo. Where the manufacturer gives no launch year, use the Year not recorded filter.

The catalog works offline after the web app has cached it. Source photos require internet access. Your garage, wishlist, saved photos and backups keep their existing links. Coverage varies by line, region and package. Unknown details and unverified prices stay blank.

# TomiTrack 0.4.30

- Browse 127 new releases across Hot Wheels, Matchbox, Tomica and Tomica Limited Vintage. The catalog now has 18,178 entries.
- Hot Wheels adds 25 mainline variants and 38 collector releases. All 250 numbered 2026 mainline slots are represented. Five previously unnumbered cars now show their collector and series numbers.
- Matchbox adds 21 Basic cars and the fourth Super Chase. Find the Subaru SVX at 105/125 and the 1968 Ford Mustang Fastback at 4/4.
- Tomica adds 30 releases and Limited Vintage adds 12. The Forester and Honda S660 each have separate standard and special editions.
- Search 38 more Hot Wheels UPCs and 38 more Tomica-family JANs. Of 132 added photo references, nine show another version of the same casting and carry a label.
- Android now offers a fresh download if a saved update goes missing or is incomplete. You can reopen the installer after canceling a valid download.
- Existing collections, wishlists, saved prices and backups remain compatible. New entries accept manual values.

# TomiTrack 0.4.29

Review update now opens the installation controls directly. Android checks the published APK manifest with a fallback to the release API, and official downloads open in the system browser.

# 0.4.28 · 2026-11-25

- Catalog browsing, brand views and search now show the newest releases first. Releases with an unknown year appear last.

# 0.4.27 · 2026-10-28

- Add the MINI GT brand tile and exactly 100 official released product references with source-backed 1:64 scale, stable MGT codes and 100 reviewed photos.
- Support explicitly unknown MINI GT launch years in catalog search, filters, details and SQLite; preserve blank release years through linked saves and v1 backups. Retain integer-year validation for all other brands.
- Keep MINI GT values manual and package/steering suffixes, UPCs and launch dates unknown where not published. Preserve every prior release, image and verification proof.
- Bundle the official brand mark for offline navigation; restrict new browser/Android photo access to the official manufacturer image folder.

# 0.4.26 · 2026-10-28

- Add 14 Matchbox releases (11 mainline/three Super Chase), 17 exact-date Tomica products, 15 official JANs and reviewed English names.
- Add 31 verified photos; preserve all earlier 17,920 release records, 4,954 images and thirteen archives. New totals: 17,951 catalog references, 4,985 photos.
- Preserve delayed and date-uncertain exclusions, including Delica Mini/Premium Hiace and twelve current-month TLV products. Keep new package-number corrections and source provenance explicit.
- Extend browser/Android image access only to the reviewed official store product-image path. Existing pricing and private collection data are unchanged.

# 0.4.25 · 2026-10-28

- Add 93 reviewed 600×600 Matchbox 2026 package photographs, completing images for all 2,954 Matchbox entries currently in the partial catalog; 4,954 photos across all brands.
- Preserve every prior photograph, batch archive and source proof; retain individual photographer credit and source-hosted, uncropped images with personal-photo priority.
- Validate supplemental photo provenance and restrict browser/Android access to the reviewed 2026 Basic image paths. Keep canonical records, English, pricing and private collections unchanged.

# 0.4.24 · 2026-10-23

- Complete available Matchbox photo coverage for the catalog's 2009–2025 entries: add 846 photo entries, including 24 visibly labeled casting references.
- Matchbox now has 2,861 photo entries; all brands total 4,861. Preserve every previous image.
- Leave 93 entries from 2026 photo-pending where reviewed sources have no suitable model photo.

# 0.4.23 · 2026-10-23

- Add 200 more distinct Matchbox variant photos from 2011–2013, bringing Matchbox to 2,015 photo entries and all brands to 4,015.
- Retain all existing photos, attribution, uncropped framing and private-photo priority.

# 0.4.22 · 2026-10-23

- Add 500 distinct Matchbox variant photos from 2013–2017, bringing Matchbox to 1,815 photo entries and all brands to 3,815.
- Preserve every existing photo, source attribution, uncropped framing and personal-photo priority.

# 0.4.21 · 2026-10-23

- Add 425 distinct Matchbox variant photos from 2017–2021, bringing Matchbox to 1,315 photo entries and the full catalog to 3,315.
- Preserve all existing photos, attribution, uncropped framing and personal-photo priority.

# 0.4.20 · 2026-10-23

- Add 140 distinct Matchbox variant photos from 2021–2022, bringing Matchbox to 890 photo entries and the full catalog to 2,890.
- Preserve every existing photo, source attribution, uncropped framing and personal-photo priority.

# 0.4.19 · 2026-10-23

- Update the TomiTrack logo and Android, Windows and browser icons to pink and yellow.
- Add 300 distinct Matchbox variant photos from 2022–2023, bringing Matchbox coverage to 750 photo entries and all brands to 2,750. Preserve all existing photos and attribution.
- Retain uncropped high-resolution source photos and private-photo priority.

# Changelog

## 0.4.18 · Pricing consistency

- Refine the shared MSRP-based pricing fallback where comparable market evidence is insufficient.
- Keep verified market averages, USD MSRP, manual values and purchase costs intact.
- Simplify the pricing explanation while preserving the existing Market Price / MSRP controls.
- Update browser, Android and Windows versions together.

## 0.4.17 · Expanded TLV and mainline price evidence

- Add 466 reviewed item-price listings across 350 additional references: 295 TLV and 55 mainline Tomica. The watch pool is now 511 listings across 364 references. 26 models have qualifying independent listing averages (previously nine). The owner-approved MSRP fallback remains when usable comparables are insufficient.
- Review 627 readable item pages from 632 exact candidates, retaining rejected/unclear variants separately. Keep original evidence and stable catalog identities.
- Bound scheduled listing reads to three requests and preserve ordered history and isolated failures.
- Keep USD item-only prices, the existing controls and MSRP fallback; update app/Android/cache versions and the landing-page version.

## 0.4.16 · Broader item-price averages

- Expand watched item asks from 3 to 45; nine exact models now have supported rolling listing averages. Shipping and checkout charges are excluded.
- Keep newly reviewed listings when refresh history exists; preserve original price age when listings end. Pin the actual seller and exact variant.
- Keep catalog prices on the boxed reference condition and preserve saved collection conditions, manual values and the MSRP fallback.

## 0.4.15 · Catalog photo prices

- Add a green Market Price button below catalog photos, matching photo width with centered label and amount. Tap to open pricing details.

## 0.4.14 · Compact price tags

- Use Market Price and MSRP with USD amounts, without subtitles. Keep green/blue tags side by side on narrow screens; pricing details remain available on tap.

## 0.4.13 · Tomica pricing in USD

- Add 1,254 verified official Tomica MSRP records alongside the preserved 1,680 TLV records.
- Keep the owner’s confirmed 10% compounded annual MSRP fallback. Display MSRP and estimates in USD with dated conversion evidence.
- Style USD MSRP in blue and estimated value in green; add two reviewed exact-variant eBay sold observations.
- Schedule validated public price/FX refreshes every 48 hours and automatic online app checks, retaining manual sync and failure recovery.
- Use shared sold → current listing → historical listing → MSRP pricing across priced models and linked portfolios. Show Market value/MSRP with TomiKing branding; methodology on tap, supplier references internal.
- Preserve manual values, purchase costs, backups, catalog identities, photos and native safe areas.


## 0.4.12 · Honest offline price-sync status

- Explicit price sync bypasses service-worker offline response fallback, so a failed network check preserves existing values and reports failure instead of claiming fresh data.
- Preserve offline app/catalog access and all 0.4.11 pricing features.

## 0.4.11 · TLV estimated values and price sync

- Import 1,680 manufacturer MSRP references and dated ECB conversion evidence for Tomica Limited Vintage.
- Prefer supported comparable-sale averages; otherwise use the owner's explicitly labeled MSRP + 10% compounded per release year rule.
- Add compact green estimate/MSRP controls above release photos and Sync price data below App updates in My garage.
- Link newly added priced TLV copies to estimated portfolio value while preserving manual fallback, purchase costs, legacy entries and backups.
- Keep eBay sold-price coverage limitations explicit; no marketplace credentials are embedded or requested in chat.

## 0.4.10 · Another 250 Matchbox photo entries

- Add 250 reviewed Matchbox release photo entries using 246 distinct 600×360 BAMCA variant photographs.
- Keep all 2,200 existing photo metadata and verification records unchanged, bringing coverage to 2,450 entries, including 450 Matchbox.
- Preserve source attribution, uncropped framing, English overlays and the Android safe-area fix.

## 0.4.9 · Cover-screen system bar spacing

- Fit the Android WebView inside a native safe-area container so status bars, three-button/gesture navigation, display cutouts and the keyboard cannot cover fixed app controls.
- Recompute insets as window dimensions and navigation modes change, forwarding zeroed handled insets to prevent WebView double spacing.
- Keep safe-area padding for iPhone Safari/PWA use, improve narrow bottom-tab label stability and reserve scroll clearance for the tabs.
- Preserve catalog, collection storage, signing identity and existing update paths.

## 0.4.8 — 2026-10-18

- Added 200 reviewed Matchbox photo entries, bringing active photo coverage to 2,200.
- Uses source-provided 600×360 BAMCA variant photographs, verified against the cited thumbnails, with source/photographer credits.
- Preserves the prior 2,000 photo entries, original catalog facts, English presentation, framing and private-photo priority.
- Batch preparation now supports explicit brand and authorized sizes; high-resolution overrides stay separate from the original candidate queue.

## 0.4.7 — 2026-10-18

- Added 500 more reviewed official Limited Vintage-family photo entries, bringing source-photo coverage to 2,000.
- Preserved all prior 1,500 photo references, source attribution, original resolution, uncropped framing and private-photo priority.
- Skipped unavailable and below-quality source images; retained the authorized 500-entry batch size.

## 0.4.6 — 2026-10-18

- Added 500 more reviewed Limited Vintage-family photo entries, bringing coverage to 1,500 entries.
- Retained source-provided resolution and framing, credits, explicit casting-reference labels and the prior 1,000 entries unchanged.
- Added regression checks for complete prior-batch preservation and casting-photo provenance.

## 0.4.5 — 2026-10-18

- Added 500 reviewed official Limited Vintage-family product photos at 600×400, bringing source-linked photo coverage to 1,000 entries.
- Preserved the original 500 image references and English/catalog identities; retained uncropped 4:3 framing, source credits and personal-photo priority.
- Archived individual batches, excluded two manufacturer unavailable-image notices, and made manual batch preparation append exactly 500 new entries with cached verification.

## 0.4.4 — 2026-10-17

- Added a separate Add to collection shortcut beside View release on catalog cards.
- Added a small wishlist heart beside the muted brand/category label, with a filled state for existing wishlist entries.
- Kept catalog-linked save forms, owned counts and independent accessible tap targets; spaced actions together beneath narrow-screen cards.

## 0.4.3 — 2026-10-17

- Added English names, colors and series presentation for all 4,268 Tomica-family references, preserving Japanese search, source facts, IDs and private collection snapshots.
- Added a capped first batch of 500 source-linked Tomica/TLV photo entries, consistent uncropped framing, source credits and explicit reference/missing-photo labels. Remaining discovered image links are queued.
- Collection cards, details, linked editing and series filters use the English presentation. Photos load online; personal photos retain priority.
- Added public SQLite English/image tables and restricted image endpoints for browser and Android.

## 0.4.2 — 2026-10-16

- Anchored brand artwork and captions to the top so long Limited Vintage labels cannot shift the card on narrow fold cover screens.
- Brand taps now open a dedicated catalog view with a brand heading, isolated results and Back to brands navigation. Clear filters stays within that brand.

## 0.4.1 — 2026-10-16

- Replaced cramped brand buttons with responsive logo cards, garage counts and clear selection states in light and dark themes.
- All Add actions now open catalog search. New collection/wishlist entries require a selected catalog release; identity fields stay attached to that release.
- Removed manual-entry fallback and demo-fixture creation paths. Per-copy details, existing entries and backup compatibility remain intact.
- Bundled brand marks and the garage save policy for offline browser/native use.

## 0.4.0 — 2026-10-16

- Recovered the unpublished 2009–2013 expansion and responsive collection/form/filter improvements; 0.3.1 was never published.
- Added 4,268 Tomica-family references, bringing the catalog to 17,920 records. Tomica history starts in 1970; Limited Vintage-family references start in 2004. Every range remains partial.
- Preserved Japanese names and added reviewed English search aliases, official release-date/scale fields, and 1,677 official checksum-valid JAN links.
- Integrated Japanese catalogs with collection/wishlist workflows, coverage/source views, offline assets and SQLite aliases/full-text search.
- Preserved all 13,652 existing Mattel records and stable IDs; private collection storage and backup schema remain unchanged.
- Tracked 283 undated products, 72 unavailable monthly archives and 88 withheld future/date-uncertain listings. Tomica Limited and historical variants remain incomplete.
- Added deterministic catalog generation checks to the release workflow. Accounts remain disabled pending backend verification.

## Recovered 0.3.1 development — 2026-10-16

- Extended the catalog to 2009–2026 with 3,487 additional 2009–2013 references: 2,428 Hot Wheels and 1,059 Matchbox. Total: 13,652 releases, 3,296 linked castings and 2,044 yearly series. Coverage remains partial.
- Preserved all 10,165 existing release records and catalog links, and linked historical releases through casting and MAN identities.
- Retained older Matchbox themed mainline sections, source citations and regional references. Expanded year filters and coverage tables from catalog data.
- Updated the offline app catalog and public SQLite download. Barcode evidence remains unchanged.
- Simplified mobile navigation and catalog filters with direct Collection access, removable filter chips and persistent filter-panel state.
- Grouped add/edit fields into expandable sections; improved touch targets, compact dialogs, save controls and safe-area spacing. Added responsive cover/inner-display layouts for foldable phones and prevented Android Activity restarts during display-size/density changes. iPhone support is through the web/PWA.
- Kept the permanent Android signing identity for in-place updates.

## 0.3.0 — 2026-10-16

- Added an attributed public catalog with 10,165 Hot Wheels/Matchbox release references, 2,780 linked castings and 1,661 yearly series from 2014–2026. All annual coverage remains explicitly partial.
- Added name, series, collector number, series position, product code, MAN number and known UPC/EAN search, plus brand/year/category/series/ownership filters and pagination.
- Added release detail, casting/series navigation, source citations, coverage tables and collection/wishlist entry from search.
- Preserved catalog links and release fields through edits, local search, CSV exports and existing-format JSON backups.
- Added checksum-valid UPC/EAN normalization with separate release and shared-assortment relationships. Barcode coverage is limited to five specific releases and two assortment codes.
- Added a portable SQLite catalog with foreign keys, indexes, full-text search, provenance and release checksums. Source import/build tools retain an audit trail.
- Kept the permanent Android signing identity; 0.2.1 installs can update in place.


## 0.2.1 — 2026-10-16

- Added optional daily Android update checks, Settings controls, download progress and Android-approved installation.
- Verify official release URL, SHA-256 digest, package, newer version and matching installed signer before installation.
- Replaced unreliable debug-key caching with a required permanent release identity and certificate verification in CI.
- Documented one-time backup/reinstall migration for early APKs with incompatible signing keys.


## 0.2.0 — 2026-10-16

- Refined portfolio hierarchy, range controls, statistics, valuable model rows and collection cards.
- Added persistent Light, Dark and Follow device settings, including native appearance hooks.
- Added managed email/password account integration, code verification and password reset/change flows.
- Separated guest/account collections and added explicit private cloud backup integration.
- Added owner-only RLS migration and backend activation guide. Accounts remain disabled until the real provider and email delivery are verified.

## Website update — 2026-10-16

- Improved phone navigation, text sizes, tap targets, hero layout and download cards.
- Desktop appearance and app version remain unchanged.

## 0.1.0 — 2026-10-16

- Initial diecast portfolio, collection and wishlist.
- Manual record entry, photos, quantities, conditions, shelves and notes.
- Manual estimates, purchase totals and recorded value history.
- Search, brand filters, sorting, grid/list views and starter catalog.
- Portable JSON backups including photos; CSV exports.
- Separate demo collection and responsive mobile/desktop interface.
- Android early-access APK, Windows installer and GitHub Pages site.
