#!/usr/bin/env python3
"""Build the portable public catalog from its validated, normalized JSON projection."""
from catalog_files import read_catalog
import argparse,json,sqlite3,tempfile,os
from pathlib import Path
root=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser();parser.add_argument('--output',default=str(root/'artifacts/TomiTrack-catalog.sqlite'));args=parser.parse_args()
data=read_catalog();english=json.loads((root/'catalog/input/tomica-english.json').read_text())['translations'];media=json.loads((root/'catalog/input/catalog-images.json').read_text())['images'];dest=Path(args.output);dest.parent.mkdir(parents=True,exist_ok=True)
overrides=json.loads((root/'catalog/input/catalog-image-overrides.json').read_text())['images']
for rid,patch in overrides.items():media[rid]={**media[rid],**patch}
supplemental=json.loads((root/'catalog/input/matchbox-2026-images.json').read_text())
for rid,image in supplemental['images'].items():
 assert rid not in media;media[rid]=image
refresh=json.loads((root/'catalog/input/release-refresh-2026-10-28.json').read_text())
for rid,image in refresh['images'].items():
 assert rid not in media;media[rid]=image
for key,value in refresh['english'].items():english.setdefault(key,value)
mini_gt=json.loads((root/'catalog/input/mini-gt.json').read_text())
for rid,image in mini_gt['images'].items():
 assert rid not in media;media[rid]=image
december = json.loads((root/'catalog/input/release-refresh-2026-12-29.json').read_text())
for rid, image in december['images'].items():
 assert rid not in media
 media[rid] = image
for key, value in december['english'].items():
 english.setdefault(key, value)
mattel = json.loads((root/'catalog/input/mattel-refresh-2026-12-29.json').read_text())
for rid, image in mattel['images'].items():
 assert rid not in media or (rid in mattel['corrections'] and '/Image_Not_Available.jpg/' in media[rid]['url'])
 media[rid] = image
for row in data['releases']:
 row.update(data['releaseDetails'].get(row['id'], {}))
def history_input(name):
 return json.loads((root/'catalog/input/history'/(name+'.json')).read_bytes())
history_batches = history_input('index')['photoBatches']
total_photos = 5127 + len(mattel['images']) + sum(b['limit'] for b in history_batches)
for key,value in history_input('tomica')['english'].items():
 english.setdefault(key,value)
batch=json.loads((root/'catalog/input/catalog-image-batch.json').read_text());active_ids=set(batch['releaseIds']);assert batch['schema']==2 and batch['limit']==total_photos and len(active_ids)==len(batch['releaseIds'])==total_photos
batch_ids=[rid for b in batch['batches']for rid in b['releaseIds']];assert len(batch['batches'])==17+len(history_batches) and [b['limit']for b in batch['batches']]==[500,500,500,500,200,250,300,140,425,500,200,846,93,31,100,42,len(mattel['images'])]+[b['limit'] for b in history_batches] and all(b['limit']==len(b['releaseIds'])for b in batch['batches']);assert batch_ids==batch['releaseIds'] and len(set(batch_ids))==total_photos
for b in batch['batches']:
 assert b['id']in ['2026-10-17-001','2026-10-18-002','2026-10-18-003','2026-10-18-004','2026-10-18-005','2026-10-18-006','2026-10-23-007','2026-10-23-008','2026-10-23-009','2026-10-23-010','2026-10-23-011','2026-10-23-012','2026-10-28-013','2026-10-28-014','2026-10-28-015','2026-12-29-016','2026-12-29-017']+[h['id'] for h in history_batches];assert json.loads((root/'catalog/input/catalog-image-batches'/(b['id']+'.json')).read_text())['releaseIds']==b['releaseIds']
previous_ids=set(batch['releaseIds'][:5217])
for spec,archive in zip(history_batches, batch['batches'][17:]):
 part=history_input(spec['input'])
 assert archive['id']==spec['id'] and list(part['images'])==archive['releaseIds']
 for rid,image in part['images'].items():
  review=part['reviews'][rid]
  proof=batch['verifiedAssets'][image['url']]
  assert rid not in previous_ids and image['kind']=='release-reference' and image['credit']
  assert review['visualReview']=='accepted' and proof['sha256']==review['imageSha256']
  assert proof['width']>=500 and proof['height']>=300 and proof['ok']
  media[rid]=image
rejected=json.loads((root/'catalog/input/catalog-image-rejections.json').read_text())['rejectedHashes'];assert all(batch['verifiedAssets'][media[rid]['url']]['sha256'] not in rejected for rid in active_ids)
media={k:v for k,v in media.items()if k in active_ids};assert len(media)==total_photos and all(batch['verifiedAssets'].get(v['url'],{}).get('ok') for v in media.values())
release_by_id={r['id']:r for r in data['releases']}
for rid,image in media.items():
 if rid in december['images']:
  proof, asset = december['reviews'][rid], batch['verifiedAssets'][image['url']]
  assert rid in december['newReleaseIds'] and proof['visualReview'] == 'accepted'
  assert image['kind'] == 'release-reference' and image['credit'] and image['sourceUrl'] == proof['sourceUrl']
  assert any(ref['url'] == image['sourceUrl'] for ref in release_by_id[rid]['sourceRefs'])
  assert asset['sha256'] == proof['imageSha256'] and asset['width'] >= 500 and asset['height'] >= 300
 if rid in mini_gt['images']:
  r=release_by_id[rid];p=mini_gt['reviews'][rid];v=batch['verifiedAssets'][image['url']]
  assert r['brandId']=='mini-gt' and r['year']is None and r['releaseStatus']=='Released' and r['productCode']==p['productCode'] and r['name']==p['name']
  assert p['visualReview']=='accepted' and image['kind']=='release-reference' and image['sourceUrl']==p['sourceUrl'] and v['sha256']==p['imageSha256']
  assert any(s['url']==image['sourceUrl']for s in r['sourceRefs']) and v['width']>=500 and v['height']>=300
 if rid in refresh['images']:
  r=release_by_id[rid];proof=refresh['reviews'][rid];v=batch['verifiedAssets'][image['url']]
  assert rid in refresh['newReleaseIds'] and proof['visualReview']=='accepted' and image['kind']=='release-reference'
  assert any(s['url']==image['sourceUrl'] for s in r['sourceRefs']) and image['credit'] and v['width']>=500 and v['height']>=300
  if r['brandId']=='matchbox':assert 0<=v['thumbnailMeanError']<=8
 if rid in supplemental['images']:
  r=release_by_id[rid];proof=supplemental['reviews'][rid];v=batch['verifiedAssets'][image['url']]
  assert r['brandId']=='matchbox' and r['year']==2026 and image['kind']=='release-reference'
  assert (proof['catalogName']==r['name'] or proof['catalogName'] in r.get('aliases',[])) and proof['sourceYear']==r['year'] and int(proof['sourceNumber'].split('/')[0])==int(r['collectorNumber'].split('/')[0]) and proof['sourceNumber'].endswith('/125')
  assert proof['sourceUrl']==image['sourceUrl'] and proof['url']==image['url'] and proof['sha256']==v['sha256'] and proof['sourceThumbnailUrl']==v['sourceThumbnailUrl']
  assert proof['photoType']==3 and proof['visualReview']=='accepted' and len(proof['sourcePageSha256'])==64 and image['credit']
  assert image['sourceUrl'].startswith('https://www.matchboyz.com/matchbox-by-year/2026/basic/') and image['sourceUrl'].endswith('_'+str(proof['sourceRecordId'])+'.html')
  assert image['url'].startswith('https://www.matchboyz.com/images/photos/2026/basic-') and image['url'].endswith('_'+str(proof['photoId'])+'_3_'+str(proof['sourceRecordId'])+'.jpg')
  assert v['width']>=500 and v['height']>=300 and 0<=v['thumbnailMeanError']<=8
 if rid in mattel['images']:
  proof, asset, row = mattel['reviews'][rid], batch['verifiedAssets'][image['url']], release_by_id[rid]
  assert proof['visualReview']=='accepted' and proof['imageSha256']==asset['sha256']
  assert asset['width']>=500 and asset['height']>=300 and image['credit']
  assert any(ref.get('url') == proof['sourceUrl'] for ref in row['sourceRefs'])
  if image['kind']=='casting-reference':
   ref = release_by_id[image['referenceReleaseId']]
   assert row['castingId']==ref['castingId'] and ref['productCode']==proof['referenceProductCode']
   assert any(s['id']=='hw-snapshot' and s['url']==image['sourceUrl'] for s in data['sources'])
   assert any(s['sourceId']=='hw-snapshot' and s['row']==proof['referenceSourceRow'] for s in ref['sourceRefs'])
  else:
   assert image['kind']=='release-reference' and image['sourceUrl']==proof['sourceUrl']
  if row['brandId']=='matchbox':
   assert 0<=asset['thumbnailMeanError']<=8 and row['collectorNumber']==proof['observedPackageNumber']
 elif image['kind']=='casting-reference':
  reference=release_by_id[image['referenceReleaseId']];assert reference['castingId']==release_by_id[rid]['castingId'];assert any(ref.get('url')==image['sourceUrl']for ref in reference['sourceRefs'])
fd,temp=tempfile.mkstemp(prefix='catalog-',suffix='.sqlite',dir=dest.parent);os.close(fd)
try:
 db=sqlite3.connect(temp);db.execute('PRAGMA foreign_keys=ON');db.executescript('''
 CREATE TABLE metadata(key TEXT PRIMARY KEY,value TEXT NOT NULL);
 CREATE TABLE brands(id TEXT PRIMARY KEY,name TEXT NOT NULL);
 CREATE TABLE castings(id TEXT PRIMARY KEY,brand_id TEXT NOT NULL REFERENCES brands(id),name TEXT NOT NULL);
 CREATE TABLE casting_aliases(casting_id TEXT NOT NULL REFERENCES castings(id),alias TEXT NOT NULL,PRIMARY KEY(casting_id,alias));
 CREATE TABLE series(id TEXT PRIMARY KEY,brand_id TEXT NOT NULL REFERENCES brands(id),year INTEGER CHECK(year IS NOT NULL OR brand_id='mini-gt'),category_id TEXT NOT NULL,name TEXT NOT NULL,family TEXT NOT NULL);
 CREATE TABLE releases(id TEXT PRIMARY KEY,casting_id TEXT NOT NULL REFERENCES castings(id),series_id TEXT NOT NULL REFERENCES series(id),brand_id TEXT NOT NULL REFERENCES brands(id),name TEXT NOT NULL,year INTEGER CHECK(year IS NOT NULL OR brand_id='mini-gt'),category_id TEXT NOT NULL,product_code TEXT,man_number TEXT,collector_number TEXT,series_number TEXT,color TEXT,variant TEXT,regions TEXT NOT NULL,tags TEXT NOT NULL,aliases TEXT NOT NULL,release_date TEXT NOT NULL,scale TEXT NOT NULL);
 CREATE TABLE release_english(release_id TEXT PRIMARY KEY REFERENCES releases(id),name TEXT NOT NULL,color TEXT NOT NULL,series_name TEXT NOT NULL,review_required INTEGER NOT NULL);
 CREATE TABLE release_images(release_id TEXT PRIMARY KEY REFERENCES releases(id),url TEXT NOT NULL,source_url TEXT NOT NULL,credit TEXT NOT NULL,kind TEXT NOT NULL,original_url TEXT NOT NULL,fallback_url TEXT NOT NULL,reference_release_id TEXT REFERENCES releases(id));
 CREATE TABLE sources(id TEXT PRIMARY KEY,name TEXT NOT NULL,url TEXT NOT NULL,details TEXT NOT NULL);
 CREATE TABLE release_sources(release_id TEXT NOT NULL REFERENCES releases(id),source_id TEXT NOT NULL REFERENCES sources(id),reference TEXT NOT NULL,PRIMARY KEY(release_id,source_id,reference));
 CREATE TABLE identifiers(id INTEGER PRIMARY KEY,value TEXT NOT NULL,gtin14 TEXT NOT NULL,scope TEXT NOT NULL CHECK(scope IN ('release','assortment')),brand_id TEXT REFERENCES brands(id),category_id TEXT,source_id TEXT NOT NULL REFERENCES sources(id),note TEXT NOT NULL,source_url TEXT NOT NULL);
 CREATE TABLE release_identifiers(release_id TEXT NOT NULL REFERENCES releases(id),identifier_id INTEGER NOT NULL REFERENCES identifiers(id),PRIMARY KEY(release_id,identifier_id));
 CREATE TABLE coverage(brand_id TEXT NOT NULL REFERENCES brands(id),year INTEGER CHECK(year IS NOT NULL OR brand_id='mini-gt'),releases INTEGER NOT NULL,status TEXT NOT NULL,details TEXT NOT NULL,PRIMARY KEY(brand_id,year));
 CREATE INDEX release_filters ON releases(brand_id,year,category_id);
 CREATE INDEX release_casting ON releases(casting_id);
 CREATE INDEX release_series ON releases(series_id);
 CREATE INDEX release_product ON releases(product_code);
 CREATE INDEX release_collector ON releases(collector_number);
 CREATE INDEX identifier_gtin ON identifiers(gtin14);
 CREATE VIRTUAL TABLE release_search USING fts5(release_id UNINDEXED,name,brand,series,year,product_code,collector_number,series_number,man_number,color,variant,aliases,tokenize='unicode61 remove_diacritics 2');
 ''')
 for key in ['schema','version','builtAt','scope']:db.execute('INSERT INTO metadata VALUES (?,?)',(key,json.dumps(data[key])))
 for x in data['brands']:db.execute('INSERT INTO brands VALUES (?,?)',(x['id'],x['name']))
 for x in data['castings']:
  db.execute('INSERT INTO castings VALUES (?,?,?)',(x['id'],x['brandId'],x['name']))
  for alias in x['aliases']:db.execute('INSERT INTO casting_aliases VALUES (?,?)',(x['id'],alias))
 for x in data['series']:db.execute('INSERT INTO series VALUES (?,?,?,?,?,?)',(x['id'],x['brandId'],x['year'],x['categoryId'],x['name'],x['family']))
 for x in data['sources']:db.execute('INSERT INTO sources VALUES (?,?,?,?)',(x['id'],x['name'],x['url'],json.dumps(x)))
 series={x['id']:x for x in data['series']};brands={x['id']:x['name']for x in data['brands']}
 for x in data['releases']:
  db.execute('INSERT INTO releases VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)',(x['id'],x['castingId'],x['seriesId'],x['brandId'],x['name'],x['year'],x['categoryId'],x['productCode'],x['manNumber'],x['collectorNumber'],x['seriesNumber'],x['color'],x['variant'],json.dumps(x['regions']),json.dumps(x['tags']),json.dumps(x.get('aliases',[])),x.get('releaseDate',''),x.get('scale','')))
  en={k:english.get(v,{}).get('text',v) for k,v in {'name':x['name'],'color':x['color'],'seriesName':series[x['seriesId']]['name']}.items()}
  db.execute('INSERT INTO release_search VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',(x['id'],en['name'],brands[x['brandId']],en['seriesName'],str(x['year'])if x['year']is not None else '',x['productCode'],x['collectorNumber'],x['seriesNumber'],x['manNumber'],en['color'],x['variant'],' '.join([x['name'],series[x['seriesId']]['name'],x['color'],*x.get('aliases',[]),*x.get('tags',[])])))
  for ref in x['sourceRefs']:db.execute('INSERT INTO release_sources VALUES (?,?,?)',(x['id'],ref['sourceId'],json.dumps(ref,sort_keys=True)))
 for x in data['releases']:
  if x['brandId'].startswith('tomica'):
   fields=[x['name'],x['color'],series[x['seriesId']]['name']];values=[english.get(v,{}).get('text',v)for v in fields]
   db.execute('INSERT INTO release_english VALUES (?,?,?,?,?)',(x['id'],*values,int(any(english.get(v,{}).get('reviewRequired')for v in fields))))
 for rid,x in media.items():db.execute('INSERT INTO release_images VALUES (?,?,?,?,?,?,?,?)',(rid,x['url'],x['sourceUrl'],x['credit'],x['kind'],x.get('originalUrl',''),x.get('fallbackUrl',''),x.get('referenceReleaseId')))
 for i,x in enumerate(data['identifiers'],1):
  gtin=''.join(c for c in x['value']if c.isdigit()).zfill(14)
  db.execute('INSERT INTO identifiers VALUES (?,?,?,?,?,?,?,?,?)',(i,x['value'],gtin,x['scope'],x.get('brandId'),x.get('categoryId'),x['sourceId'],x.get('note',''),x['sourceUrl']))
  for rid in x.get('releaseIds',[]):db.execute('INSERT INTO release_identifiers VALUES (?,?)',(rid,i))
 for x in data['coverage']:db.execute('INSERT INTO coverage VALUES (?,?,?,?,?)',(x['brandId'],x['year'],x['releases'],x['status'],json.dumps(x)))
 pricing=json.loads((root/'web/app/catalog/prices.json').read_text())
 db.executescript('''
 CREATE TABLE release_msrp(release_id TEXT PRIMARY KEY REFERENCES releases(id),amount_jpy INTEGER NOT NULL,tax_included INTEGER NOT NULL,source_url TEXT NOT NULL,observed_at TEXT NOT NULL);
 CREATE TABLE price_sales(source_url TEXT PRIMARY KEY,release_id TEXT NOT NULL REFERENCES releases(id),amount_cents INTEGER NOT NULL,currency TEXT NOT NULL,condition TEXT NOT NULL,sold_at TEXT NOT NULL,evidence_json TEXT NOT NULL);
 CREATE TABLE price_listings(source_url TEXT NOT NULL,observed_at TEXT NOT NULL,release_id TEXT NOT NULL REFERENCES releases(id),amount_cents INTEGER NOT NULL,currency TEXT NOT NULL,condition TEXT NOT NULL,active INTEGER NOT NULL,evidence_json TEXT NOT NULL,PRIMARY KEY(source_url,observed_at));
 CREATE TABLE pricing_metadata(key TEXT PRIMARY KEY,value TEXT NOT NULL);
 ''')
 for rid,x in pricing['msrp'].items():
  assert release_by_id[rid]['brandId']in ['tomica','tomica-limited-vintage']
  db.execute('INSERT INTO release_msrp VALUES (?,?,?,?,?)',(rid,x['amount'],int(x['taxIncluded']),x['sourceUrl'],x['observedAt']))
 for x in pricing['sales']:db.execute('INSERT INTO price_sales VALUES (?,?,?,?,?,?,?)',(x['sourceUrl'],x['releaseId'],x['amountCents'],x['currency'],x['condition'],x['soldAt'],json.dumps(x,sort_keys=True)))
 for x in pricing.get('listings',[]):db.execute('INSERT INTO price_listings VALUES (?,?,?,?,?,?,?,?)',(x['sourceUrl'],x['observedAt'],x['releaseId'],x['amountCents'],x['currency'],x['condition'],int(x['active']),json.dumps(x,sort_keys=True)))
 for key in ['asOf','fx']:db.execute('INSERT INTO pricing_metadata VALUES (?,?)',(key,json.dumps(pricing[key],sort_keys=True)))
 assert not db.execute('PRAGMA foreign_key_check').fetchall()
 assert db.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
 db.commit();db.execute('VACUUM');count=db.execute('SELECT count(*) FROM releases').fetchone()[0];db.close();os.replace(temp,dest);print(f'Built {dest.name}: {count} releases; foreign keys, FTS5 and integrity checks pass.')
finally:
 if Path(temp).exists():Path(temp).unlink()
