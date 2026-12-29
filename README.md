# TomiTrack by TomiKing

A diecast collection tracker for Android, Windows and the web. Version 0.4.31 is a local-first early-access foundation.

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

Version 0.4.31 includes **46,712 catalog references** with **19,644 reviewed photo links**. The bundled catalog works offline and each release includes a portable SQLite database. There are 43 cited Hot Wheels UPCs, 1,714 Limited Vintage-family JANs, 62 Tomica JANs and two shared assortment codes. A shared code returns candidate releases. See [Catalog documentation](catalog/README.md) for source coverage.

## Coverage by brand

| Brand | References | Photos | Release years |
| --- | ---: | ---: | --- |
| Hot Wheels | 16,943 | 11,828 | 1968–2026 |
| Matchbox | 22,587 | 3,558 | 1953–2026 |
| Tomica | 4,314 | 1,467 | 1970–2026 |
| Tomica Limited Vintage | 1,721 | 1,644 | 2004–2026 |
| MINI GT | 1,147 | 1,147 | Year not recorded |

For 2026, Hot Wheels includes 440 mainline variants across all 250 numbers. Matchbox includes all 125 Basic numbers, four separate Super Chases and 397 other references. Additional regional, specialty and packaging variants remain to be documented across all brands.

MINI GT includes manufacturer-listed Released products. Search the exact item code, name or series. Product photos may show a sample or one steering or packaging configuration. Dates in names can refer to the full-size car or race. Source-hosted images require an internet connection. Personal photos take priority.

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

The app retains Japanese names and displays reviewed English names. Official Takara Tomy and TOMYTEC records are supplemented with dated collector references, including the numbered Tomica Limited chronology. The research log identifies 53 undated products, 72 unavailable manufacturer monthlies and 67 future or unresolved date listings.

Public pricing refresh runs on a separate GitHub Actions schedule targeting every 48 hours (elapsed-time gating across month boundaries; scheduler delays are possible). It refreshes dated ECB USD conversion and exact known manufacturer evidence; changed/ambiguous Tomica pages retain prior evidence pending review. It does not infer new sales from retail stock or sold counters. The app checks the published snapshot every 48 hours while online/on resume, persists its last successful check, and backs off six hours after failure. Manual Sync price data remains available. New independent sold observations still require verifiable variant, condition, final price and exact date; no bulk eBay/Mercari feed is connected. Private collections never leave the device. Price-only snapshot refreshes redeploy Pages without repackaging installers; installed apps download the new overlay.
