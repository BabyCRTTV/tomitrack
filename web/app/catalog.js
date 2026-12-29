import {englishRelease} from './catalog-presentation.js';
/** Catalog search operates on public release facts, separately from private garage records. */
export const CATEGORY_NAMES={mainline:'Mainline',premium:'Premium',silver:'Silver Series',themed:'Themed',multipack:'Multipacks',collectors:'Collectors','moving-parts':'Moving Parts',promotional:'Promotional',other:'Other releases',foreign:'Tomica Foreign',limited:'Tomica Limited',long:'Tomica Long',dream:'Dream Tomica','premium-unlimited':'Premium Unlimited',international:'International',exclusive:'Exclusives',motorized:'Motorized',character:'Character releases',playsets:'Playsets',vintage:'Limited Vintage','vintage-neo':'Vintage Neo','vintage-43':'Vintage 43','vintage-special':'Vintage special series'};
export function searchText(value){return String(value??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/&/g,' and ').replace(/[’‘`']/g,'').replace(/[^\p{L}\p{N}\p{M}]+/gu,' ').trim().replace(/\s+/g,' ')}
export function canonicalGtin(value){const text=String(value??'').trim();if(!/^[\d\s-]+$/.test(text))return '';const digits=text.replace(/[\s-]/g,'');if(![8,12,13,14].includes(digits.length))return '';let sum=0;for(let i=digits.length-2,p=0;i>=0;i--,p++)sum+=Number(digits[i])*(p%2===0?3:1);return (10-sum%10)%10===Number(digits.at(-1))?digits.padStart(14,'0'):''}
export function catalogItem(release){return {name:release.name,brand:release.brand,scale:release.scale||'',series:release.seriesName,color:release.color||release.variant,catalogReleaseId:release.id,catalogCastingId:release.castingId,releaseYear:release.year??'',productCode:release.productCode,collectorNumber:release.collectorNumber,seriesNumber:release.seriesNumber,manNumber:release.manNumber,quantity:1,paid:0,value:0,status:'owned',condition:'Boxed'}}
export function createCatalog(dataset){
 if(dataset?.schema!==1||!Array.isArray(dataset.releases)||!Array.isArray(dataset.castings)||!Array.isArray(dataset.series)||!Array.isArray(dataset.brands)||!Array.isArray(dataset.identifiers))throw new Error('Unsupported catalog data.');
 const brands=new Map(dataset.brands.map(x=>[x.id,x])),castings=new Map(dataset.castings.map(x=>[x.id,x])),series=new Map(dataset.series.map(x=>[x.id,x])),releaseMap=new Map(),barcodeMap=new Map();
 const releases=dataset.releases.map(original=>{
   const extra=dataset.releaseDetails?.[original.id];
   const x=extra ? {...original,...extra} : original;
   const casting=castings.get(x.castingId),set=series.get(x.seriesId),brand=brands.get(x.brandId);if(!casting||!set||!brand||set.brandId!==x.brandId||casting.brandId!==x.brandId||set.year!==x.year||releaseMap.has(x.id)||!(Number.isInteger(x.year)&&x.year>=(x.brandId==='matchbox'?1953:x.brandId==='hot-wheels'?1968:1970)&&x.year<=2100||x.brandId==='mini-gt'&&x.year===null&&x.releaseStatus==='Released'))throw new Error('Catalog reference check failed.');const r=englishRelease(x,set.name);
   r.name ||= casting.name;
   r.brand=brand.name;
   r.aliases=[x.name,set.name,x.color,...(casting.aliases||[]),...(x.aliases||[])];
   r._nameSearch=searchText([r.name,...r.aliases].join(' '));
   const details=searchText([r.brand,r.year,r.seriesName,r.productCode,r.collectorNumber,r.seriesNumber,
     r.manNumber,r.color,r.variant,...(r.tags||[]),CATEGORY_NAMES[r.categoryId]].join(' '));
   r._search=r._nameSearch+' '+details;
   r._numbers=((r.collectorNumber+' '+r.seriesNumber).match(/\d+/g)||[]).map(v=>String(Number(v)));
   releaseMap.set(r.id,r);return r});
 const compareNumber = new Intl.Collator(undefined,{numeric:true}).compare;
 releases.sort((a,b)=>b.year-a.year||(b.releaseDate||'').localeCompare(a.releaseDate||'')||a.brand.localeCompare(b.brand)||compareNumber(String(a.collectorNumber),String(b.collectorNumber))||a.name.localeCompare(b.name)||a.id.localeCompare(b.id));
 for(const entry of dataset.identifiers){const key=canonicalGtin(entry.value);if(!key)throw new Error('Invalid catalog barcode.');if(entry.scope==='release'&&(!entry.releaseIds?.length||entry.releaseIds.some(id=>!releaseMap.has(id))))throw new Error('Broken barcode link.');if(entry.scope==='assortment'&&(!brands.has(entry.brandId)||!entry.categoryId))throw new Error('Broken assortment link.');barcodeMap.set(key,[...(barcodeMap.get(key)||[]),entry])}
 function search({query='',brandId='',year='',categoryId='',seriesId='',seriesName='',castingId='',ownership='',ownedItems=[],offset=0,limit=48}={}){
  const raw=String(query).trim().slice(0,200),gtin=canonicalGtin(raw),barcodeLike=/^[\d\s-]+$/.test(raw)&&raw.replace(/\D/g,'').length>=8,tokens=searchText(raw).split(' ').filter(Boolean),entries=gtin?(barcodeMap.get(gtin)||[]):[];
  const exactIds=new Set(entries.filter(x=>x.scope==='release').flatMap(x=>x.releaseIds));const assortments=entries.filter(x=>x.scope==='assortment');const counts=new Map();for(const x of ownedItems){if(!x.catalogReleaseId)continue;const c=counts.get(x.catalogReleaseId)||{owned:0,wish:0};c[x.status==='wish'?'wish':'owned']+=x.quantity;counts.set(x.catalogReleaseId,c)}
  const found=[];let total=0;const start=Math.max(0,offset),end=start+Math.max(1,Math.min(100,limit));for(const r of releases){if(brandId&&r.brandId!==brandId||year&&(year==='unknown'?r.year!==null:r.year!==Number(year))||categoryId&&r.categoryId!==categoryId||seriesId&&r.seriesId!==seriesId||seriesName&&r.seriesName!==seriesName||castingId&&r.castingId!==castingId)continue;const count=counts.get(r.id)||{owned:0,wish:0};if(ownership==='owned'&&!count.owned||ownership==='wish'&&!count.wish||ownership==='missing'&&count.owned)continue;
   if(barcodeLike){if(!gtin||!exactIds.has(r.id)&&!assortments.some(a=>a.brandId===r.brandId&&a.categoryId===r.categoryId))continue}
   else if(tokens.some(t=>/^\d{1,3}$/.test(t)?!r._numbers.includes(String(Number(t)))&&!r._nameSearch.includes(t):!r._search.includes(t)))continue;
   if(total>=start && total<end)found.push({release:r,count});total++
  }
  // Filtering preserves the newest-first release order before pagination.
  return {total,items:found,barcode:barcodeLike?{valid:!!gtin,known:entries.length>0,shared:assortments.length>0,entries}:null};
 }
 const seriesNames=new Map(releases.map(r=>[r.seriesId,r.seriesName]));
 return {dataset,releases,get:id=>releaseMap.get(id),search,seriesOptions:({brandId='',year='',categoryId=''}={})=>dataset.series.filter(x=>seriesNames.has(x.id)&&(!brandId||x.brandId===brandId)&&(!year||(year==='unknown'?x.year===null:x.year===Number(year)))&&(!categoryId||x.categoryId===categoryId)).map(x=>({...x,name:seriesNames.get(x.id)||x.name})).sort((a,b)=>a.name.localeCompare(b.name)||b.year-a.year),related:id=>{const r=releaseMap.get(id);return r?search({castingId:r.castingId,limit:100}).items.map(x=>x.release).filter(x=>x.id!==id):[]}};
}
