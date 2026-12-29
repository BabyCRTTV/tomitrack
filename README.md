# TomiTrack by TomiKing

A diecast collection tracker for Android, Windows and the web. Version 0.4.30 is a local-first early-access foundation.

## Use it

- Website and browser app: https://babycrttv.github.io/tomitrack/
- Android APK and Windows installer: https://github.com/BabyCRTTV/tomitrack/releases/latest
- Browser demo: https://babycrttv.github.io/tomitrack/app/?demo=1

Add collection and wishlist entries by selecting a release from the catalog. Brand tiles show bundled manufacturer marks, catalog counts and the distinct linked releases in your garage. Tap a brand to open its catalog; Back to brands restores the brand grid. Clear filters stays within the opened brand. New free-form entries are disabled; catalog identity stays fixed while condition, quantity, photo, inspected color/scale, purchase cost, estimate, shelf and notes remain editable. Existing legacy entries and v1 backups remain compatible. Search/filter/sort, maintain a wishlist, move purchases into your collection, and export/import portable JSON backups. CSV exports are available for spreadsheets.

## Scope and data

Accounts are implemented but registration awaits backend activation. The app clearly reports this state. Until activated, data stays in IndexedDB on each device. Once enabled, account collections are isolated by user ID, and users can explicitly upload or restore a private cloud backup. There is no automatic live sync. JSON backups include photos; CSV does not. Import replaces the collection after confirmation. Collection history records effective valuation snapshots when records change or a price sync changes the total. It is not verified market performance. USD only in this first version. The public release catalog contains 18,178 attributed references, including 13,751 Hot Wheels/Matchbox (2009–2026) and 4,327 Tomica-family references (1970 onward), plus 100 official MINI GT product references. Coverage is partial; it is not a manufacturer-verified complete catalog. Generic illustrations are used only in the collection/demo; source photos are not bundled. The demo never writes into your real collection.

Android 0.2.1 introduces in-app update checks, verified downloads and the Android installer. Releases require one permanent signing identity stored in encrypted GitHub Actions secrets. Android asks you to approve installation. The original 0.1.0 and 0.2.0 APKs used different, unretained development keys, so their users need a one-time backup/reinstall/restore migration. See ANDROID-UPDATES.md. Windows binaries are not publisher-code-signed and may show SmartScreen; Windows automatic updates remain future work.

## Release catalog

Search by name, series, release year, product/toy code, collector number, series position, Matchbox MAN number and known UPC/EAN. Filter by brand, year, category, series and ownership. Select a release to review its sources, add to your collection or wishlist, and browse related releases of the casting. Stable catalog IDs and release metadata survive edits and JSON backups.

Barcode coverage includes 43 specifically cited Mattel UPCs, 1,689 checksum-valid TOMYTEC JAN links, 41 Takara Tomy Mall JAN links, and two shared basic-car assortment codes. Shared codes produce candidates and never claim to identify a unique model. Missing facts remain unknown. The public catalog is bundled offline with native apps, and a searchable SQLite download is included in releases. See `catalog/README.md` for provenance, counts, coverage and maintenance.

## Matchbox photo coverage

All **2,990 existing Matchbox catalog references** now have a photo, including the 93 remaining 2026 entries added in 0.4.25. The latest batch uses 600×600 source-hosted package photographs from Matchboyz with individual photographer attribution. Earlier casting references remain labeled; global release/variant coverage is still partial. Across all brands, 5,217 entries have photos. Private photos take priority, and source photos require connectivity.

## MINI GT starter catalog

MINI GT now has a dedicated catalog brand tile with **100 official manufacturer product references and photos**. Search by exact MGT code, collector number, model name or source category, then add a linked copy to your garage or wishlist. The source marks each selected product Released and publishes its 1:64 scale. Launch dates/years are not consistently supplied and stay unrecorded; vehicle/race years and image timestamps are never treated as toy release years. The year filter includes Year not recorded.

Photos retain their original 900×600 or 1500×1000 resolution and load from MINI GT / TSM-Model with attribution. They may show samples or one LHD/RHD/packaging configuration. No unseen SKU suffixes, UPCs, exact color fields, quantities or automatic market/MSRP prices are invented. Product-level casting links do not imply reviewed cross-edition relationships. Coverage is partial and excludes pre-orders, Kaido House and sets from this first batch. Existing collections and portable v1 backups are preserved.

## Latest reviewed releases

Version 0.4.30 adds 63 Hot Wheels and 22 Matchbox releases. The 440 Hot Wheels mainline variants cover 250 numbered slots in 2026. All 125 numbered 2026 Matchbox Basic cars and four Super Chases have individual references. The catalog also adds 38 manufacturer UPCs for Hot Wheels collector releases. Nine new photos show another edition of the same casting and are labeled accordingly.

The same update adds 30 Tomica and 12 Tomica Limited Vintage references with 42 manufacturer photos. Search 38 new JANs or look up a release by its English or Japanese name. The Subaru Forester and Honda S660 each have separate standard and special editions. The Delica Mini, Premium Hiace and both S660s use the revised dates. Twelve TOMYTEC products retain their October 2026 release month. These additions have no automatic pricing data yet.

## Market prices

Tomica has 1,254 and Tomica Limited Vintage has 1,680 source-cited manufacturer list prices. All displayed prices, including MSRP, use USD with dated conversion evidence. Market Price and MSRP buttons display USD; tap for the pricing method. Reliable exact-variant/condition sold averages take priority (at least 3 verified sales in 180 days); otherwise independent current/historical listing averages take priority before the MSRP-based fallback applies 10% growth per calendar year since release, converted to USD with a dated ECB rate. The pricing basis and indicative-price explanation appear on tap. Four manufacturer zero prices remain unknown. Current sold evidence is sparse and does not yet produce a reliable average; eBay bulk access is not connected.

Add 466 reviewed item-price listings across 350 additional references: 295 TLV and 55 mainline Tomica. The watch pool is now 511 listings across 364 references. 26 models have qualifying independent listing averages (previously nine). The owner-approved MSRP fallback remains when usable comparables are insufficient. See `catalog/research/pricing-expansion-2026-10-19.md` for coverage and review limits.

Sync price data under App updates in My garage downloads the latest reviewed public snapshot. Newly added priced TLV copies default to linked valuation, with an editable fallback and a manual option. Existing entries remain manual. No purchase costs/manual values are overwritten, no collection uploads occur during price sync, and JSON backups retain the valuation mode. Other brands remain manual.

## Development

Node 22+: `npm ci`, `npm test`, `npm run check`. Serve `web/` using any static server. Electron: `npm start`; Windows installer: `npm run dist:win` on Windows. Android: Java 17, SDK 35, Gradle 8.11.1; run `npm run prepare:android` then `gradle -p android assembleDebug`.

GitHub Actions verifies the shared domain code, builds Android and Windows, publishes assets and SHA256SUMS to a versioned release. The Pages workflow publishes `web/`. Pages must use GitHub Actions as its source.

## Architecture

- `web/app/`: shared application, domain validation, IndexedDB persistence and offline browser cache.
- `web/`: TomiKing-branded landing page, downloads, privacy notice and assets.
- `desktop/`: sandboxed Electron wrapper without Node access in the renderer.
- `android/`: offline WebViewAssetLoader wrapper, scoped photo/file chooser and document export. Native HTTPS release downloads and the configured authentication host; Android installation approval uses REQUEST_INSTALL_PACKAGES. No camera or broad storage permissions.
- `catalog/`: sourced inputs, normalized relational catalog, import report and provenance.
- `tests/`: catalog relationships/search/barcodes, SQLite, validation, calculations, backups, account boundaries and themes.

## Responsive layouts

The app adapts to narrow cover screens, wider unfolded displays and desktop windows. Mobile navigation includes Collection and Explore; catalog filters have removable chips, and add/edit groups optional details into expandable sections. Safe-area padding and larger form controls support iPhone browser/PWA use. Android fits the WebView inside a native container padded for system bars, cutouts and the keyboard, preserving the live page across fold-related display changes. Fold8 and iPhone Duo hardware testing remains pending; there is no native iOS package.

## Appearance and accounts

Light, Dark and Follow device modes are available in My garage. Preferences persist on the device. The app uses the official Supabase SDK with memory-only sessions; it does not save passwords or refresh tokens in browser storage. See `backend/README.md` for backend provisioning, email verification, RLS checks and activation. Configuration remains disabled until those checks pass.

## Next milestones

Live account activation and verification; expanded catalog coverage, casting links and barcode evidence; expanded sold-price evidence; barcode identification; social features. No API keys or third-party pricing integration are included yet.

TomiTrack branding, custom icon and generated hero artwork were created for this project. Hero generation brief: a red 1:64 Japanese sports coupe on a warm ivory studio backdrop, without text or logos. The image was generated with the built-in image tool and is in `web/assets/diecast-hero.webp`. Manufacturer names are descriptive references. TomiTrack is not affiliated with Collectr.

## Historical Tomica catalog

Version 0.4.30 integrates 2,631 Tomica and 1,696 Limited Vintage-family references. Japanese names are retained; reviewed English search aliases support discovery. Official Takara Tomy monthly announcements and TOMYTEC product records are prioritized; older numbered editions are separately labeled collector references. All coverage is partial. Tomica Limited awaits reviewed release dates; 283 undated products, 72 unavailable monthly pages and 58 pending listings are tracked as research gaps. See catalog/README.md.


Public pricing refresh runs on a separate GitHub Actions schedule targeting every 48 hours (elapsed-time gating across month boundaries; scheduler delays are possible). It refreshes dated ECB USD conversion and exact known manufacturer evidence; changed/ambiguous Tomica pages retain prior evidence pending review. It does not infer new sales from retail stock or sold counters. The app checks the published snapshot every 48 hours while online/on resume, persists its last successful check, and backs off six hours after failure. Manual Sync price data remains available. New independent sold observations still require verifiable variant, condition, final price and exact date; no bulk eBay/Mercari feed is connected. Private collections never leave the device. Price-only snapshot refreshes redeploy Pages without repackaging installers; installed apps download the new overlay.
