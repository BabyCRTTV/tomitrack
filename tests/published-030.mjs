// Recover the original record sets for milestone checksums and release-specific tests.
import {readFileSync} from 'node:fs';
import live from '../web/app/catalog/data.js';
import current from '../web/app/catalog/presentation-data.js';
const read = name=>JSON.parse(readFileSync('catalog/'+name+'.json'));
const index = read('history-index');
export const historyIds = new Set(index.releases);
const selected = (rows,condition)=>Object.fromEntries(Object.entries(rows).filter(([id])=>condition(id)));
const prior = key=>{
  const added = new Set(index[key]);
  return live[key].filter(row=>!added.has(row.id));
};
export const data = {...live,
  releases:prior('releases'),series:prior('series'),castings:prior('castings'),
  releaseDetails:selected(live.releaseDetails,id=>id.startsWith('hw-') && live.releaseDetails[id].collectorNumber),
  identifiers:live.identifiers.filter(x=>!x.releaseIds?.some(id=>historyIds.has(id)))
};
const ids = new Set(read('input/catalog-image-batch').releaseIds.slice(0,5217));
const images = selected(current.images,id=>ids.has(id));
const counts = Object.fromEntries(data.brands.map(({id})=>{
  const rows=data.releases.filter(r=>r.brandId===id);
  return [id,{total:rows.length,images:rows.filter(r=>images[r.id]).length}];
}));
export const presentation = {...current,images,counts,
  translations:selected(current.translations,id=>!historyIds.has(id))};
