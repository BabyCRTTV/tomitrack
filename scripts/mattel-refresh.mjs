/** Offline additions and verified number corrections for previously unnumbered releases. */
import {readFileSync} from 'node:fs';
import {canonicalGtin} from '../web/app/catalog.js';

export const mattel = JSON.parse(readFileSync(
  new URL('../catalog/input/mattel-refresh-2026-12-29.json',import.meta.url)
));

function elapsed(date, cutoff) {
  if (/^2026-(0[1-9]|1[0-2])$/.test(date)) return date < cutoff.slice(0,7);
  return /^2026-\d\d-\d\d$/.test(date) && date <= cutoff &&
    Number.isFinite(Date.parse(date)) && new Date(date).toISOString().slice(0,10) === date;
}

export function appendMattel({add, releases, series, sources}) {
  const sourceIds = new Set(sources.map(x => x.id));
  for (const source of mattel.sources) {
    if (sourceIds.has(source.id)) throw new Error('Duplicate catalog source ' + source.id);
    sourceIds.add(source.id);
    sources.push(source);
  }
  const codes = new Set(), numbers = new Set();
  for (const r of releases.values()) {
    if (r.brandId === 'hot-wheels') codes.add(r.productCode);
    if (r.brandId === 'matchbox' && r.year === 2026) numbers.add(r.collectorNumber);
  }
  const {rows, newReleaseIds, corrections, reviews} = mattel;
  if (mattel.schema !== 1 || mattel.cutoff !== '2026-12-29' ||
      rows.length !== newReleaseIds.length || new Set(newReleaseIds).size !== rows.length) {
    throw new Error('Invalid Mattel refresh');
  }
  for (const [index, row] of rows.entries()) {
    const id = newReleaseIds[index], proof = reviews[id];
    if (row.year !== 2026 || releases.has(id) || !proof || proof.name !== row.name ||
        !row.sourceRefs.some(s => s.url === proof.sourceUrl) ||
        !row.sourceRefs.every(s => sourceIds.has(s.sourceId)) ||
        !/^[a-f0-9]{64}$/.test(proof.sourcePageSha256)) {
      throw new Error('Review required for ' + id);
    }
    if (row.brandId === 'matchbox') {
      if (!/^MB\d+[a-z]?$/i.test(row.manNumber) || row.manNumber !== proof.manNumber ||
          numbers.has(row.collectorNumber) || row.collectorNumber !== proof.observedPackageNumber ||
          row.color !== proof.color) throw new Error('Check Matchbox package ' + id);
      numbers.add(row.collectorNumber);
    } else {
      if (row.brandId !== 'hot-wheels' || !row.productCode || codes.has(row.productCode) ||
          proof.productCode !== row.productCode) throw new Error('Check Hot Wheels SKU ' + id);
      if (row.releaseDate && (!elapsed(row.releaseDate, mattel.cutoff) || row.releaseDate !== proof.releaseDate)) {
        throw new Error('Check release date ' + id);
      }
      codes.add(row.productCode);
    }
    add(row, {reviewed:true});
    if (!releases.has(id)) throw new Error('Release identity mismatch ' + id);
  }

  // Keep published records byte-identical. Resolve missing numbers at read time in
  // the shared app and SQLite export, leaving saved private snapshots untouched.
  const details = {};
  for (const [id, patch] of Object.entries(corrections)) {
    const row = releases.get(id), proof = reviews[id];
    const target = [...series.values()].find(s => s.name === patch.seriesName &&
      s.year === 2026 && s.brandId === 'hot-wheels' && s.categoryId === 'mainline');
    if (!target || row?.brandId !== 'hot-wheels' || row.year !== 2026 ||
        row.categoryId !== 'mainline' || row.collectorNumber || row.seriesNumber ||
        row.productCode !== patch.productCode || patch.productCode !== proof.productCode ||
        patch.collectorNumber !== proof.collectorNumber || patch.seriesNumber !== proof.seriesNumber ||
        patch.seriesName !== proof.seriesName || !patch.sourceRefs.some(s => s.url === proof.sourceUrl)) {
      throw new Error('Unsupported collector number correction ' + id);
    }
    details[id] = {
      collectorNumber:patch.collectorNumber, seriesNumber:patch.seriesNumber, seriesId:target.id,
      aliases:[...(row.aliases || []), ...patch.aliases], sourceRefs:[...row.sourceRefs, ...patch.sourceRefs]
    };
  }
  return details;
}

export function appendMattelBarcodes(identifiers, releases) {
  const seen = new Set(identifiers.map(x => canonicalGtin(x.value)));
  for (const entry of mattel.identifiers) {
    const [id] = entry.releaseIds, row = releases.get(id), key = canonicalGtin(entry.value);
    if (!key || seen.has(key) || entry.scope !== 'release' || entry.releaseIds.length !== 1 ||
        !mattel.newReleaseIds.includes(id) || entry.brandId !== row.brandId ||
        mattel.reviews[id].upc !== entry.value ||
        !row.sourceRefs.some(s => s.url === entry.sourceUrl && s.sourceId === entry.sourceId)) {
      throw new Error('Unverified or shared UPC ' + entry.value);
    }
    identifiers.push(entry);
    seen.add(key);
  }
}

export function checkMattelPhoto(id, image, asset, releases, sources) {
  const proof = mattel.reviews[id], row = releases.get(id);
  if (proof?.visualReview !== 'accepted' || !image.credit || asset.width < 500 || asset.height < 300 ||
      proof.imageSha256 !== asset.sha256 || !row.sourceRefs.some(s => s.url === proof.sourceUrl)) {
    throw new Error('Mattel photo evidence mismatch ' + id);
  }
  if (row.brandId === 'matchbox' && (image.kind !== 'release-reference' ||
      !image.url.endsWith('_' + proof.photoId + '_3_' + proof.sourceRecordId + '.jpg') ||
      asset.sourceThumbnailUrl !== proof.sourceThumbnailUrl ||
      !(asset.thumbnailMeanError >= 0 && asset.thumbnailMeanError <= 8))) {
    throw new Error('Matchbox thumbnail mismatch ' + id);
  }
  if (image.kind === 'casting-reference') {
    const original = releases.get(image.referenceReleaseId);
    const source = sources.find(s => s.id === 'hw-snapshot');
    if (!original || original.castingId !== row.castingId || original.productCode !== proof.referenceProductCode ||
        source.url !== image.sourceUrl || !original.sourceRefs.some(ref =>
          ref.sourceId === source.id && ref.row === proof.referenceSourceRow)) {
      throw new Error('Unverified casting reference ' + id);
    }
  } else if (image.kind !== 'release-reference' || image.sourceUrl !== proof.sourceUrl) {
    throw new Error('Unverified release photo ' + id);
  }
}
