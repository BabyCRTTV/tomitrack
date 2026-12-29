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
                   r.year<1970 || r.year>2026 || !proof || proof.name!==r.name ||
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
  const index = Object.fromEntries(Object.entries(maps).map(([key,map])=>
    [key,[...map.keys()].filter(id=>!prior[key].has(id)).sort()]));
  writeFileSync('catalog/history-index.json',JSON.stringify(index)+'\n');
}
