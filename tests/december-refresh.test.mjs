import {mattel} from '../scripts/mattel-refresh.mjs';
const mattelIds = new Set(mattel.newReleaseIds);
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import data from '../web/app/catalog/data.js';
import {canonicalGtin, catalogItem, createCatalog} from '../web/app/catalog.js';
import {catalogPhoto, presentation} from '../web/app/catalog-presentation.js';
import {prepareGarageItem} from '../web/app/garage.js';
import {validateBackup} from '../web/app/domain.js';

const input = path => JSON.parse(readFileSync(`catalog/input/${path}.json`, 'utf8'));
const refresh = input('release-refresh-2026-12-29');
const ids = new Set(refresh.newReleaseIds);
const added = data.releases.filter(r => ids.has(r.id));
const engine = createCatalog(data);
const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

test('December adds 42 products without changing the previous catalog, identifiers or display data', () => {
  assert.equal(data.releases.length, 18178);
  assert.equal(ids.size, 42);
  assert.equal(added.length, 42);
  assert.equal(added.filter(r => r.brandId === 'tomica').length, 30);
  assert.equal(added.filter(r => r.brandId === 'tomica-limited-vintage').length, 12);
  for (const key of ['releases', 'castings', 'series']) {
    const laterIds = {releases:mattel.newReleaseIds, castings:mattel.newCastingIds, series:mattel.newSeriesIds};
    const newIds = new Set([...refresh.tomica[key].map(r => r.id), ...laterIds[key]]);
    const previous = data[key].filter(r => !newIds.has(r.id));
    assert.equal(hash(previous), refresh.baselineHashes[key], key);
    assert.equal(previous.length + newIds.size, data[key].length);
  }
  const previousCodes = data.identifiers.filter(x => !x.releaseIds?.some(id => ids.has(id) || mattelIds.has(id)));
  assert.equal(hash(previousCodes), refresh.baselineHashes.identifiers);
  for (const key of ['translations', 'images']) {
    const previous = Object.entries(presentation[key]).filter(([id]) => !ids.has(id) && !Object.hasOwn(mattel.images,id));
    assert.equal(hash(Object.fromEntries(previous)), refresh.baselineHashes[key], key);
  }
});

test('reviewed English text preserves source names and the precision of each release date', () => {
  for (const row of added) {
    const proof = refresh.reviews[row.id];
    const release = engine.get(row.id);
    assert.equal(release.originalName, row.name);
    assert.equal(release.reviewRequired, false);
    assert.ok(release.name && release.seriesName);
    assert.doesNotMatch([release.name, release.seriesName, release.color].join(' '),
      /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u);
    assert.equal(row.year, 2026);
    assert.equal(row.releaseDate, proof.releaseDate);
    assert.ok(row.sourceRefs.some(s => s.url === proof.sourceUrl));
    assert.match(proof.sourcePageSha256, /^[a-f0-9]{64}$/);
    if (row.brandId === 'tomica-limited-vintage') {
      assert.equal(row.releaseDate, '2026-10');
      assert.equal(row.scale, '1:64');
    } else {
      assert.match(row.releaseDate, /^2026-(11|12)-\d{2}$/);
      assert.ok(row.releaseDate <= refresh.cutoff);
    }
  }
  for (const jan of ['4904810092445', '4904810072065']) {
    assert.equal(engine.search({query: jan}).items[0].release.releaseDate, '2026-11-28');
  }
});

test('all December photos match the active and archived evidence for the reviewed release', () => {
  const batch = input('catalog-image-batch');
  const archive = input('catalog-image-batches/2026-12-29-016');
  assert.equal(archive.limit, 42);
  assert.deepEqual(archive.releaseIds, refresh.newReleaseIds);
  assert.deepEqual(batch.batches.find(b => b.id === archive.id).releaseIds, archive.releaseIds);
  assert.equal(Object.keys(presentation.images).length, 5217);
  const photoHashes = new Set();
  for (const row of added) {
    const photo = catalogPhoto(row.id);
    const proof = refresh.reviews[row.id];
    assert.equal(photo.kind, 'release-reference');
    assert.equal(photo.url, refresh.images[row.id].url);
    assert.ok(photo.credit && row.sourceRefs.some(s => s.url === photo.sourceUrl));
    assert.equal(proof.visualReview, 'accepted');
    const asset = refresh.verifiedAssets[photo.url];
    assert.ok(asset.ok && asset.width >= 500 && asset.height >= 300);
    assert.equal(asset.sha256, proof.imageSha256);
    photoHashes.add(asset.sha256);
    assert.deepEqual(batch.verifiedAssets[photo.url], asset);
    assert.deepEqual(archive.verifiedAssets[photo.url], asset);
  }
  assert.equal(photoHashes.size, 42);
});

test('38 unique new JANs each resolve to one release and four products remain unassigned', () => {
  const codes = data.identifiers.filter(x => x.releaseIds?.some(id => ids.has(id)));
  assert.deepEqual(codes, refresh.tomica.identifiers);
  assert.equal(codes.length, 38);
  assert.equal(new Set(codes.map(x => x.value)).size, 38);
  assert.equal(new Set(codes.flatMap(x => x.releaseIds)).size, 38);
  for (const {value, releaseIds} of codes) {
    assert.match(value, /^\d{13}$/);
    assert.ok(canonicalGtin(value));
    assert.equal(releaseIds.length, 1);
    assert.equal(refresh.reviews[releaseIds[0]].jan, value);
    const hit = engine.search({query: value});
    assert.equal(hit.barcode.shared, false);
    assert.deepEqual(hit.items.map(item => item.release.id), releaseIds);
  }
});

test('Forester and S660 editions stay distinct in search, related releases and v1 backups', () => {
  for (const [name, edition, date, standard, special] of [
    [/Forester/i, /First Special Edition/, '2026-11-21', '4904810092421', '4904810092155'],
    [/S660/i, /Launch Edition/, '2026-12-19', '4904810072072', '4904810064626']
  ]) {
    const editions = [standard, special].map(query => engine.search({query}).items[0].release);
    const [a, b] = editions;
    assert.notEqual(a.id, b.id);
    assert.doesNotMatch(a.name, edition);
    assert.match(b.name, edition);
    assert.equal(a.castingId, b.castingId);
    assert.ok(engine.related(a.id).some(r => r.id === b.id));
    const items = editions.map((release, i) => {
      assert.ok(ids.has(release.id));
      assert.match(release.name, name);
      assert.equal(release.releaseDate, date);
      const selected = catalogItem(release);
      return prepareGarageItem({...selected, status: i ? 'wish' : 'owned', quantity: i ? 1 : 2,
        upc: i ? special : standard, notes: 'Shelf B', paid: 6, value: 9.25}, {selected});
    });
    const restored = validateBackup({format: 'tomitrack', schema: 1, items}).items;
    assert.deepEqual(restored, items);
    const matches = engine.search({castingId: a.castingId, ownedItems: restored}).items;
    assert.deepEqual(matches.find(x => x.release.id === a.id).count, {owned: 2, wish: 0});
    assert.deepEqual(matches.find(x => x.release.id === b.id).count, {owned: 0, wish: 1});
  }
});
