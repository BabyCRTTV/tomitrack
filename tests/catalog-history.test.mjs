import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import live from '../web/app/catalog/data.js';
import current from '../web/app/catalog/presentation-data.js';
import {canonicalGtin,createCatalog} from '../web/app/catalog.js';
import {data,presentation,historyIds} from './published-030.mjs';

const read = path=>JSON.parse(readFileSync('catalog/'+path+'.json'));
const db=createCatalog(live);
const snapshot=read('input/history/baseline');
const additions=db.releases.filter(r=>historyIds.has(r.id));

test('0.4.30 release, casting, series, barcode, correction, English and photo records all survive',()=>{
  for (const [key,expected] of Object.entries(snapshot.hashes)) {
    const actual=data[key]??presentation[key];
    assert.equal(Object.keys(actual).length,expected.count,key);
    assert.equal(createHash('sha256').update(JSON.stringify(actual)).digest('hex'),expected.sha256,key);
  }
  assert.equal(live.releases.length,18178+historyIds.size);
  assert.equal(additions.length,historyIds.size);
  assert.ok(data.releases.every(r=>db.get(r.id).castingId===r.castingId));
});

test('every catalog brand grows and every claimed launch year has searchable releases',()=>{
  for (const [brandId,start] of [['hot-wheels',1968],['matchbox',1953],['tomica',1970],['tomica-limited-vintage',2004]]) {
    const years=live.coverage.filter(r=>r.brandId===brandId);
    assert.equal(years.length,2027-start);
    assert.ok(years.every((r,n)=>r.year===start+n && r.status==='partial' && r.releases>0));
    assert.ok(db.search({brandId,year:start}).total>0);
    assert.ok(additions.some(r=>r.brandId===brandId));
  }
  assert.equal(db.search({brandId:'hot-wheels',year:1968}).total,16);
  assert.equal(db.search({brandId:'hot-wheels',year:1973}).total,34);
  assert.equal(db.search({brandId:'matchbox',year:1953,query:'RW01A'}).items[0].release.name,'Aveling Barford Diesel Road Roller');
  assert.equal(db.search({brandId:'matchbox',year:2026}).total,526);
  assert.equal(db.search({brandId:'mini-gt',year:'unknown'}).total,1147);
  assert.equal(new Set(db.releases.filter(r=>r.brandId==='mini-gt').map(r=>r.productCode)).size,1147);
  const dates=read('input/history/tomica').reviews;
  assert.equal(additions.filter(r=>r.brandId.startsWith('tomica')&&!r.releaseDate).length,29);
  for (const r of additions) {
    if (r.brandId==='mini-gt') {
      assert.equal(r.releaseStatus,'Released');
      assert.equal(r.year,null);
      assert.ok(current.images[r.id]);
    } else assert.ok(Number.isInteger(r.year));
    if (r.brandId.startsWith('tomica')) {
      const en=current.translations[r.id];
      assert.ok(en.name && !en.reviewRequired);
      if (!r.releaseDate) {
        const evidence=dates[r.id];
        assert.equal(evidence.year,r.year);
        assert.ok(evidence.dateEvidence);
        continue;
      }
      assert.ok(r.releaseDate<=live.builtAt);
      if (r.releaseDate.length===7) assert.ok(r.releaseDate<live.builtAt.slice(0,7));
    }
  }
});

test('corrected package names and MAN numbers retain the previous identity and search aliases',()=>{
  const id='mb-2026-7a989c08fecefc86';
  const old=data.releases.find(r=>r.id===id),row=db.get(id);
  assert.equal(old.name,'Ford GT40');
  assert.equal(row.name,'2005 Ford GT');
  assert.equal(row.collectorNumber,'93/125');
  for (const query of [row.name,old.name,row.manNumber]) {
    assert.ok(db.search({brandId:'matchbox',year:2026,query}).items.some(x=>x.release.id===old.id));
  }
  assert.equal(Object.keys(live.releaseDetails).filter(id=>id.startsWith('mb-')).length,92);
  assert.equal(db.releases.filter(r=>r.brandId==='hot-wheels'&&r.name.endsWith(' /')).length,0);
  assert.equal(current.images[id].url,presentation.images[id].url);
});

test('each new JAN retrieves one exact release, checked with the original manufacturer code',()=>{
  const jan=live.identifiers.filter(x=>x.releaseIds?.some(id=>historyIds.has(id)));
  assert.equal(jan.length,46);
  for (const x of jan) {
    assert.ok(canonicalGtin(x.value));
    assert.equal(x.scope,'release');
    const result=db.search({query:x.value});
    assert.equal(result.total,1);
    assert.equal(result.items[0].release.id,x.releaseIds[0]);
  }
});

test('six installed release parts and the presentation table are in the versioned offline cache',async()=>{
  const handlers={};
  let precached;
  const sw=readFileSync('web/app/sw.js','utf8');
  runInNewContext(sw,{self:{location:{href:'https://example.org/app/sw.js'},addEventListener:(k,fn)=>handlers[k]=fn,skipWaiting(){}},
    caches:{open:async()=>({addAll:requests=>{
      assert.ok(requests.every(request=>request.cache==='reload'));
      precached=requests.map(request=>request.url.replace('https://example.org/app/','./'));
    }})},URL,Request});
  let installed;
  handlers.install({waitUntil:p=>installed=p});
  await installed;
  assert.equal(read('catalog').releaseParts.length,6);
  for (const {name,count,sha256} of read('catalog').releaseParts) {
    assert.ok(precached.includes('./catalog/releases-'+name+'.js'));
    const bytes=readFileSync('catalog/releases/'+name+'.json','utf8').replaceAll('\r\n','\n');
    assert.equal(createHash('sha256').update(bytes).digest('hex'),sha256);
    assert.equal(JSON.parse(bytes).length,count);
  }
  assert.ok(precached.includes('./catalog/presentation-data.js'));
});

test('all appended photo archives retain full resolution proofs and prior associations',()=>{
  const b=read('input/catalog-image-batch');
  const manifest=read('input/history/index');
  assert.equal(b.id,manifest.photoBatches.at(-1).id);
  const ids=new Set(b.releaseIds.slice(0,5217));
  for(const spec of manifest.photoBatches) {
    const archive=read('input/catalog-image-batches/'+spec.id);
    assert.equal(archive.releaseIds.length,spec.limit);
    for(const id of archive.releaseIds) {
      assert.ok(!ids.has(id));
      ids.add(id);
      const image=current.images[id], proof=archive.verifiedAssets[image.url];
      assert.equal(proof.sha256,b.verifiedAssets[image.url].sha256);
      assert.ok(image.credit && proof.ok && proof.width>=500 && proof.height>=300);
      assert.equal(image.kind,'release-reference');
    }
  }
  assert.equal(ids.size,Object.keys(current.images).length);
});
