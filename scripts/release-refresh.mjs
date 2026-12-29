/** Reviewed incremental inputs; no source fetching during builds or app startup. */
import{readFileSync}from'node:fs';
import{canonicalGtin}from'../web/app/catalog.js';
export const releaseRefresh=JSON.parse(readFileSync(new URL('../catalog/input/release-refresh-2026-10-28.json',import.meta.url)));
export function appendReviewedTomica({castings,series,releases}){
 const d=releaseRefresh;
 if(d.schema!==1||d.cutoff!=='2026-10-28'||d.tomica.releases.length!==17||d.matchboxRows.length!==14)throw new Error('Invalid reviewed release refresh');
 for(const r of d.tomica.castings){if(castings.has(r.id))throw new Error('Reviewed casting collision');castings.set(r.id,r);}
 for(const r of d.tomica.series){if(series.has(r.id))throw new Error('Reviewed series collision');series.set(r.id,r);}
 for(const r of d.tomica.releases){
  const proof=d.reviews[r.id];
  if(releases.has(r.id)||r.brandId!=='tomica'||!/^2026-10-\d{2}$/.test(r.releaseDate)||r.releaseDate>d.cutoff||proof.releaseDate!==r.releaseDate||!r.sourceRefs.some(s=>s.url===proof.sourceUrl)||!castings.has(r.castingId)||!series.has(r.seriesId))throw new Error('Invalid new Tomica release/date '+r.id);
  releases.set(r.id,r);
 }
 for(const x of d.tomica.identifiers)if(!canonicalGtin(x.value)||x.sourceId!=='takara-tomica-mall'||!x.releaseIds.every(id=>d.tomica.releases.some(r=>r.id===id)))throw new Error('Invalid reviewed new JAN');
 return d.tomica.identifiers;
}

export const decemberRefresh = JSON.parse(readFileSync(
  new URL('../catalog/input/release-refresh-2026-12-29.json', import.meta.url)
));

export function appendDecemberTomica({castings, series, releases}, previousIdentifiers) {
  const {schema, cutoff, tomica, reviews, newReleaseIds} = decemberRefresh;
  const ids = new Set(newReleaseIds);
  if (schema !== 1 || cutoff !== '2026-12-29' || ids.size !== 42 ||
      newReleaseIds.length !== ids.size || tomica.releases.length !== ids.size) {
    throw new Error('Invalid December release batch');
  }
  for (const [map, rows] of [[castings, tomica.castings], [series, tomica.series]]) {
    for (const row of rows) {
      if (map.has(row.id)) throw new Error('Duplicate Tomica identity ' + row.id);
      map.set(row.id, row);
    }
  }

  for (const r of tomica.releases) {
    const proof = reviews[r.id];
    // TOMYTEC supplies only a month. Never fill in a day or accept a still-open month.
    const date = r.releaseDate;
    const elapsed = r.brandId === 'tomica-limited-vintage'
      ? date === '2026-10' && date < cutoff.slice(0, 7)
      : r.brandId === 'tomica' && /^2026-(11|12)-\d{2}$/.test(date) &&
        date <= cutoff && new Date(date).toISOString().slice(0, 10) === date;
    if (!elapsed || r.year !== 2026 || !ids.has(r.id) || releases.has(r.id) ||
        !castings.has(r.castingId) || series.get(r.seriesId)?.categoryId !== r.categoryId ||
        proof?.brandId !== r.brandId || proof.name !== r.name || proof.releaseDate !== date ||
        !r.sourceRefs.some(ref => ref.url === proof.sourceUrl) ||
        !/^[a-f0-9]{64}$/.test(proof.sourcePageSha256)) {
      throw new Error('Invalid December release evidence ' + r.id);
    }
    releases.set(r.id, r);
  }

  const seen = new Set(previousIdentifiers.map(x => canonicalGtin(x.value)));
  const linked = new Set();
  for (const entry of tomica.identifiers) {
    const key = canonicalGtin(entry.value);
    const [id] = entry.releaseIds;
    const row = releases.get(id);
    if (!key || !/^\d{13}$/.test(entry.value) || seen.has(key) || entry.scope !== 'release' ||
        entry.releaseIds.length !== 1 || !ids.has(id) || linked.has(id) ||
        entry.brandId !== row.brandId || reviews[id].jan !== entry.value ||
        !row.sourceRefs.some(ref => ref.sourceId === entry.sourceId && ref.url === entry.sourceUrl)) {
      throw new Error('Invalid or conflicting JAN ' + entry.value);
    }
    seen.add(key);
    linked.add(id);
  }
  if (linked.size !== 38 || newReleaseIds.some(id => !!reviews[id].jan !== linked.has(id))) {
    throw new Error('December JAN evidence is incomplete');
  }
  return tomica.identifiers;
}
