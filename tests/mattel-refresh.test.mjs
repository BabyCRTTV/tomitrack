import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {mattel, checkMattelPhoto} from '../scripts/mattel-refresh.mjs';
import data from '../web/app/catalog/data.js';
import {canonicalGtin, catalogItem, createCatalog} from '../web/app/catalog.js';
import {allowedCatalogImage} from '../web/app/catalog-image-policy.js';
import {catalogPhoto, photoAttribution, presentation} from '../web/app/catalog-presentation.js';
import {prepareGarageItem} from '../web/app/garage.js';
import {validateBackup} from '../web/app/domain.js';

const catalog = createCatalog(data);
const ids = new Set(mattel.newReleaseIds);
const added = catalog.releases.filter(r => ids.has(r.id));
const input = file => JSON.parse(readFileSync('catalog/input/' + file + '.json'));
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('85 new Mattel references retain all previous records, barcodes and active photos', () => {
  assert.equal(ids.size, 85);
  assert.equal(added.length, 85);
  assert.equal(added.filter(r => r.brandId === 'hot-wheels').length, 63);
  assert.equal(added.filter(r => r.brandId === 'matchbox').length, 22);
  const additions = {releases:ids, castings:new Set(mattel.newCastingIds), series:new Set(mattel.newSeriesIds)};
  for (const [key, extra] of Object.entries(additions)) {
    const previous = data[key].filter(row => !extra.has(row.id));
    assert.equal(hash(previous), mattel.baselineHashes[key], key);
    assert.equal(data[key].length, previous.length + extra.size);
  }
  const codes = data.identifiers.filter(x => !x.releaseIds?.some(id => ids.has(id)));
  assert.equal(hash(codes), mattel.baselineHashes.identifiers);
  const oldImages = Object.entries(presentation.images).filter(([id]) => !Object.hasOwn(mattel.images,id));
  assert.equal(oldImages.length, 5127);
  assert.equal(hash(Object.fromEntries(oldImages)), mattel.baselineHashes.images);
});

test('Matchbox 2026 has 125 unique Basic numbers and four distinct Super Chase numbers', () => {
  const rows = catalog.releases.filter(r => r.brandId === 'matchbox' && r.year === 2026);
  assert.equal(rows.length, 129);
  for (const total of [125,4]) {
    const numbers = rows.filter(r => r.collectorNumber.endsWith('/' + total));
    assert.equal(numbers.length, total);
    assert.deepEqual(numbers.map(r => parseInt(r.collectorNumber)).sort((a,b) => a-b),
      Array.from({length:total}, (_, i) => i+1));
    assert.ok(numbers.every(r => (r.variant === 'Super Chase') === (total === 4)));
  }
  const result = catalog.search({brandId:'matchbox', year:2026, query:'Subaru SVX'});
  assert.equal(result.total, 1);
  assert.equal(result.items[0].release.collectorNumber, '105/125');
  assert.equal(rows.find(r => r.collectorNumber === '4/4').name, '1968 Ford Mustang Fastback');
  assert.equal(presentation.counts.matchbox.images, presentation.counts.matchbox.total);
});

test('Hot Wheels 2026 spans numbers 001–250 and keeps each mainline product distinct', () => {
  const mainline = catalog.releases.filter(r => r.year === 2026 && r.brandId === 'hot-wheels' && r.categoryId === 'mainline');
  assert.equal(mainline.length, 440);
  assert.equal(new Set(mainline.map(r => r.productCode)).size, 440);
  assert.deepEqual([...new Set(mainline.map(r => r.collectorNumber))].sort(),
    Array.from({length:250}, (_, i) => String(i+1).padStart(3,'0')));
  assert.equal(mainline.filter(r => ids.has(r.id)).length, 25);
  assert.equal(Object.keys(data.releaseDetails).length, 5);
  for (const [id, patch] of Object.entries(mattel.corrections)) {
    const row = catalog.get(id);
    const old = data.releases.find(r => r.id === id);
    assert.equal(old.collectorNumber, '');
    for (const key of ['productCode','seriesName','seriesNumber','collectorNumber']) assert.equal(row[key], patch[key]);
    const result = catalog.search({query:row.productCode, year:2026, seriesName:row.seriesName});
    assert.deepEqual(result.items.map(x => x.release.id), [id]);
  }
  const copies = ['JJK64','JJM29'].map((code,i) => {
    const r = catalog.search({query:code}).items[0].release;
    assert.equal(r.collectorNumber, '249');
    assert.equal(r.tags.includes('Super Treasure Hunt'), Boolean(i));
    const selected = catalogItem(r);
    return prepareGarageItem({...selected, status:i ? 'wish' : 'owned', paid:3, value:10}, {selected});
  });
  assert.notEqual(copies[0].catalogReleaseId, copies[1].catalogReleaseId);
  assert.deepEqual(validateBackup({format:'tomitrack', schema:1, items:copies}).items, copies);
});

test('38 Hot Wheels collector UPCs each identify one exact release with a sourced date', () => {
  assert.equal(mattel.identifiers.length, 38);
  assert.equal(new Set(mattel.identifiers.flatMap(x => x.releaseIds)).size, 38);
  for (const {value, releaseIds, productCode} of mattel.identifiers) {
    assert.match(value, /^\d{12}$/);
    assert.ok(canonicalGtin(value));
    const result = catalog.search({query:value});
    assert.equal(result.barcode.shared, false);
    assert.deepEqual(result.items.map(x => x.release.id), releaseIds);
    const r = result.items[0].release;
    assert.ok(ids.has(r.id));
    assert.equal(r.productCode, productCode);
    assert.equal(r.scale, '1:64');
    assert.equal(r.releaseDate, mattel.reviews[r.id].releaseDate);
    assert.ok(r.sourceRefs.some(s => ['sale','shipping'].includes(s.dateBasis) && s.evidence));
    assert.ok(r.releaseDate <= mattel.cutoff);
  }
  assert.equal(catalog.search({query:'RLC Ferrari'}).total, 2);
  assert.equal(catalog.search({query:'SDCC'}).total, 2);
});

test('batch 017 preserves prior evidence and distinguishes nine same-casting photos', () => {
  const batch = input('catalog-image-batch');
  for (const entry of batch.batches) {
    const archive = input('catalog-image-batches/' + entry.id);
    assert.deepEqual(archive.releaseIds, entry.releaseIds);
    for (const [url, asset] of Object.entries(archive.verifiedAssets)) assert.deepEqual(batch.verifiedAssets[url], asset);
  }
  const archive = input('catalog-image-batches/2026-12-29-017');
  assert.deepEqual(archive.releaseIds, Object.keys(mattel.images));
  assert.deepEqual(archive.verifiedAssets, mattel.verifiedAssets);
  assert.equal(new Set(Object.values(archive.verifiedAssets).map(x => x.sha256)).size, 90);
  const map = new Map(catalog.releases.map(r => [r.id, r]));
  let casting = 0;
  for (const id of archive.releaseIds) {
    const photo = catalogPhoto(id), asset = archive.verifiedAssets[photo.url];
    assert.ok(asset.ok && asset.width >= 500 && asset.height >= 300);
    assert.ok(ids.has(id) || Object.hasOwn(mattel.corrections,id));
    checkMattelPhoto(id, photo, asset, map, data.sources);
    if (photo.kind === 'casting-reference') {
      casting++;
      assert.match(photoAttribution(id), /Same casting/);
      assert.equal(map.get(photo.referenceReleaseId).castingId, map.get(id).castingId);
    }
  }
  assert.equal(casting, 9);
});

test('Mattel image access is limited to versioned source photographs', () => {
  const url = catalogPhoto(mattel.identifiers[0].releaseIds[0]).url;
  assert.ok(allowedCatalogImage(url));
  for (const other of [url.replace('mattel.com','mattel.com.example'), url.replace('1024x','160x'),
    url.replace('/files/','/products/'), url.replace('?v=','?other='), url + '&extra=1', url.replace('https:','http:')]) {
    assert.equal(allowedCatalogImage(other), false, other);
  }
});
