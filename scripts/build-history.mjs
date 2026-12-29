/** Offline expansion. Original source snapshots, IDs and source citations remain immutable. */
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {canonicalGtin} from '../web/app/catalog.js';

const input = file => JSON.parse(readFileSync(new URL('../catalog/input/history/'+file+'.json',import.meta.url)));
export const history = input('index');
export const components = new Map(history.inputs.map(name => [name,input(name)]));
const baseline = input('baseline');
const checksum = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const sha = value => /^[a-f0-9]{64}$/.test(value);
const validSource = url => typeof url === 'string' && url.startsWith('https://');

export function verifyPrevious(key, previous) {
  const expected = baseline.hashes[key];
  if (Object.keys(previous).length !== expected.count || checksum(previous) !== expected.sha256) {
    throw new Error('Changed published '+key+' in baseline '+baseline.commit);
  }
}

function released(r) {
  const value = r.releaseDate;
  if (!value) return true;
  if (!value.startsWith(r.year+'-')) return false;
  if (/^\d{4}-(?:0[1-9]|1[012])$/.test(value)) return value < history.cutoff.slice(0,7);
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && value <= history.cutoff &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
}

function validateMini(r, proof) {
  const url = proof?.sourceUrl;
  if (r.brandId !== 'mini-gt' || r.year !== null || r.releaseDate ||
      r.releaseStatus !== 'Released' || proof?.status !== 'Released' ||
      !r.productCode || proof.productCode !== r.productCode || proof.name !== r.name ||
      !sha(proof.sourcePageSha256) ||
      !/^https:\/\/minigt\.tsm-models\.com\/index\.php\?action=product-detail&id=\d+$/.test(url) ||
      !r.sourceRefs.some(s => s.sourceId === 'minigt-official' && s.url === url)) {
    throw new Error('Unverified MINI GT identity '+r.id);
  }
}

export function appendHistory({castings,series,releases,sources,identifiers,add,releaseDetails}) {
  const maps = {castings,series,releases};
  const prior = {};
  for (const [key,map] of Object.entries(maps)) {
    verifyPrevious(key, [...map.values()].sort((a,b)=>a.id.localeCompare(b.id)));
    prior[key] = new Set(map.keys());
  }
  verifyPrevious('identifiers',identifiers);
  verifyPrevious('releaseDetails',releaseDetails);
  const sourceIds = new Set(sources.map(s => s.id));
  const codes = new Set(identifiers.map(r => canonicalGtin(r.value)));
  const miniCodes = new Set([...releases.values()].filter(r=>r.brandId==='mini-gt').map(r=>r.productCode.toUpperCase()));
  for (const [name,part] of components) {
    const initial = releases.size;
    for (const s of part.sources || []) {
      if (!s.id || sourceIds.has(s.id) || !s.name || !validSource(s.url)) throw new Error('Check history source '+s.id);
      sources.push(s);
      sourceIds.add(s.id);
    }
    if (name === 'hot-wheels' || name === 'matchbox') {
      const refs = new Set();
      if (name === 'hot-wheels') {
        for (const page of Object.values(part.pages)) {
          if (!sha(page.sha256) || !validSource(page.finalUrl)) throw new Error('Unverified Hot Wheels checklist');
          refs.add(page.finalUrl);
        }
      }
      for (const [index,r] of part.rows.entries()) {
        if (r.brandId !== name || !r.name || !Number.isInteger(r.year) || !r.sourceRefs?.length ||
            r.year < (name==='hot-wheels'?1968:1953) || r.year > 2026 ||
            /^(?:File:|TBD$|None$)|\bunreleased\b|planned release/i.test(r.name) ||
            !r.sourceRefs.every(s => sourceIds.has(s.sourceId) && (name !== 'hot-wheels' ||
              (['hw-snapshot','hw-series-positions'].includes(s.sourceId)
                ? Number.isInteger(s.row) && s.row>0 : refs.has(s.url))))) {
          throw new Error('Unverified '+name+' row '+(index+1));
        }
        const id = add(r,{reviewed:true, published:prior.releases});
        if (!id || (part.newReleaseIds && part.newReleaseIds[index] !== id)) {
          throw new Error('Check '+name+' identity '+index+' '+id+' '+part.newReleaseIds?.[index]);
        }
      }
    } else {
      const group = part.tomica || part;
      for (const key of ['castings','series']) {
        for (const r of group[key] || []) {
          if (!r.id || maps[key].has(r.id)) throw new Error('Duplicate '+key+' '+r.id);
          maps[key].set(r.id,r);
        }
      }
      for (const r of group.releases) {
        const proof = part.reviews[r.id];
        if (!r.name || !r.id || releases.has(r.id) || !r.sourceRefs?.length ||
            !r.sourceRefs.every(s => sourceIds.has(s.sourceId)) || !released(r)) {
          throw new Error('Check history release '+r.id);
        }
        if (name==='mini-gt') {
          validateMini(r,proof);
          const code=r.productCode.toUpperCase();
          if (miniCodes.has(code)) throw new Error('Duplicate MINI GT item code '+code);
          miniCodes.add(code);
        } else if (name !== 'tomica' || !r.brandId.startsWith('tomica') || !Number.isInteger(r.year) ||
                   r.year<1970 || r.year>2026 || !proof || proof.name!==r.name || proof.year!==r.year ||
                   proof.releaseDate!==r.releaseDate || (!r.releaseDate && !proof.dateEvidence) ||
                   !sha(proof.sourcePageSha256) || !r.sourceRefs.some(s=>s.url===proof.sourceUrl)) {
          throw new Error('Check Japanese release source '+r.id);
        }
        releases.set(r.id,r);
      }
      for (const entry of group.identifiers || []) {
        const code=canonicalGtin(entry.value), [id]=entry.releaseIds, r=releases.get(id);
        if (!code || codes.has(code) || entry.scope!=='release' || entry.releaseIds.length!==1 ||
            prior.releases.has(id) || !r || entry.brandId!==r.brandId ||
            !r.sourceRefs.some(s=>s.sourceId===entry.sourceId && s.url===entry.sourceUrl)) {
          throw new Error('Conflicting or unverified identifier '+entry.value);
        }
        codes.add(code);
        identifiers.push(entry);
      }
    }
    console.log('Added',releases.size-initial,'from',name);
  }
  // A slash used to separate the finish from the model name is not part of the casting.
  for (const r of releases.values()) {
    if (r.brandId==='hot-wheels' && r.variant && r.name.endsWith(' /')) {
      releaseDetails[r.id]={...releaseDetails[r.id], name:r.name.slice(0,-2), aliases:[...(r.aliases||[]),r.name]};
    }
  }
  const details = input('matchbox-details');
  const cards = input('../matchbox-2026-images');
  for (const [id,patch] of Object.entries(details.corrections)) {
    const r = releases.get(id), proof = details.reviews[id];
    if (!prior.releases.has(id) || r.brandId!=='matchbox' || r.year!==2026 || r.manNumber ||
        proof?.visualReview !== 'accepted' || !sha(proof.sourcePageSha256) ||
        proof.url !== cards.images[id]?.url || proof.imageSha256 !== cards.reviews[id]?.sha256 ||
        proof.catalogNumber!==r.collectorNumber || proof.manNumber!==patch.manNumber ||
        !patch.sourceRefs.some(s=>sourceIds.has(s.sourceId) && s.url===proof.sourceUrl) ||
        patch.name && !patch.aliases.includes(r.name)) throw new Error('Invalid Matchbox correction '+id);
    releaseDetails[id] = {manNumber:patch.manNumber, aliases:[...(r.aliases||[]),...patch.aliases],
      sourceRefs:[...r.sourceRefs,...patch.sourceRefs], tags:r.tags.filter(t=>t!=='Casting ID pending'),
      ...(patch.name?{name:patch.name}:{})};
  }
  const index = Object.fromEntries(Object.entries(maps).map(([key,map])=>
    [key,[...map.keys()].filter(id=>!prior[key].has(id)).sort()]));
  writeFileSync('catalog/history-index.json',JSON.stringify(index)+'\n');
}

// Archived reviews are local inputs. No image hosts are contacted by this build.
export function applyReviewedMedia(media,english,batch,rows) {
  const previous = new Set(batch.releaseIds.slice(0,baseline.hashes.images.count));
  const published = new Map(rows.map(r=>[r.id,r]));
  const supplements = new Map();
  for (const [key,entry] of Object.entries(components.get('tomica').english)) {
    english.translations[key] ??= entry;
  }
  for (const [i,spec] of history.photoBatches.entries()) {
    const part = components.get(spec.input) || input(spec.input);
    const archive = input('../catalog-image-batches/'+spec.id);
    if (archive.brand!==spec.brand || batch.batches[i+17]?.id!==spec.id ||
        JSON.stringify(archive.releaseIds)!==JSON.stringify(Object.keys(part.images))) {
      throw new Error('Wrong photo archive '+spec.id);
    }
    for (const [id,image] of Object.entries(part.images)) {
      const proof=part.reviews[id], row=published.get(id), asset=batch.verifiedAssets[image.url];
      if (previous.has(id) || supplements.has(id) || !row || !image.credit ||
          image.kind!=='release-reference' || proof?.visualReview!=='accepted' ||
          !sha(proof.imageSha256) || asset?.sha256!==proof.imageSha256 ||
          part.verifiedAssets[image.url]?.sha256!==asset.sha256 ||
          archive.verifiedAssets[image.url]?.sha256!==asset.sha256 ||
          !asset.ok || asset.width<500 || asset.height<300 || !asset.contentType.startsWith('image/')) {
        throw new Error('Photo review failed '+id);
      }
      if (spec.brand==='hot-wheels') {
        if (row.brandId!=='hot-wheels' || !row.sourceRefs.some(s=>s.sourceId==='hw-snapshot' && s.row===proof.sourceRow) ||
            image.sourceUrl!=='https://hotwheels.fandom.com/wiki/File:'+image.url.split('/revision')[0].split('/').pop()) {
          throw new Error('Wrong Hot Wheels image row '+id);
        }
      } else if (proof.sourceUrl!==image.sourceUrl || !sha(proof.sourcePageSha256) ||
                 !row.sourceRefs.some(s=>s.url===image.sourceUrl) || proof.name!==row.name ||
                 (spec.brand==='tomica-family' ? !row.brandId.startsWith('tomica') : row.brandId!==spec.brand)) {
        throw new Error('Image source mismatch '+id);
      }
      if (spec.input==='matchbox-archive' && (proof.year!==row.year ||
          proof.manNumber!==row.manNumber || proof.catalogNumber!==row.collectorNumber ||
          !sha(proof.variationPageSha256) || !sha(proof.sourceLineupSha256) ||
          !proof.variationUrl.startsWith('https://www.bamca.org/id/') ||
          proof.sourceThumbnailUrl!==asset.sourceThumbnailUrl ||
          proof.sourceThumbnailUrl.replace('/s_','/l_')!==image.url ||
          !sha(asset.thumbnailSha256) || !(asset.thumbnailMeanError>=0 && asset.thumbnailMeanError<=8))) {
        throw new Error('Matchbox variation mismatch '+id);
      }
      if (spec.input==='matchbox-photos' && (row.year!==2026 || row.collectorNumber!==proof.catalogNumber ||
          row.manNumber!==proof.manNumber || proof.photoType!==3 || !proof.photoCredit ||
          !image.url.endsWith('_'+proof.photoId+'_3_'+proof.sourceRecordId+'.jpg') ||
          !image.sourceUrl.endsWith('_'+proof.sourceRecordId+'.html') ||
          proof.sourceThumbnailUrl!==asset.sourceThumbnailUrl || !sha(asset.thumbnailSha256) ||
          !(asset.thumbnailMeanError>=0 && asset.thumbnailMeanError<=8))) {
        throw new Error('Matchbox package mismatch '+id);
      }
      media.images[id]=image;
      supplements.set(id,proof.imageSha256);
    }
  }
  return previous;
}
