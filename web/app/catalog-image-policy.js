/** Only source-image endpoints used by the reviewed public catalog. */
export function allowedCatalogImage(value){
 try{
  const u=new URL(value);if(u.protocol!=='https:'||u.username||u.password||u.port||u.hash||/%(?:2f|5c|2e)/i.test(u.pathname))return false;
  if(u.hostname==='static.wikia.nocookie.net')return /^\/hotwheels\/images\/[a-f0-9]\/[a-f0-9]{2}\/[^/]+(?:\/revision\/latest(?:\/scale-to-width-down\/\d+)?)?$/.test(u.pathname);
  if(u.hostname==='creations.mattel.com')return /^\/cdn\/shop\/files\/[A-Za-z0-9_-]+_1024x\.jpg$/.test(u.pathname)&&/^\?v=\d{10}$/.test(u.search);
  if(u.hostname==='www.matchboyz.com')return /^\/images\/photos\/2026\/(?:thumbnail\/)?(?:(?:basic|collectors|moving-parts|working-rigs|jurassic-world|european-series|candy-series|rally-series|super-cars-series|japan-series|truck-series|bmw-series|skybusters)-[a-z0-9-]+_[0-9]+_3_[0-9]+|moving-parts-laborghini-hurac%C3%A1n-sterrato_10408_3_10729)\.jpg$/.test(u.pathname)&&!u.search;
  if(u.hostname==='takaratomymall.jp')return /^\/img\/goods\/L\/\d{13}_[a-f0-9]{32}\.jpg$/.test(u.pathname)&&!u.search;
  if(u.hostname==='minigt.tsm-models.com')return /^\/upload\/(?:picfile_list\/[A-Za-z0-9_-]+\.(?:jpe?g|png|webp)|mini_gt\/products_gif\/product_pic_big\/[0-9]+_[0-9]+\.(?:jpe?g|png|webp)|picfile\/[0-9]{4}\/[0-9]{2}\/[0-9]{17}\.jpe?g)$/i.test(u.pathname)&&!u.search;
  if(u.hostname==='www.bamca.org')return /^\/pic\/(?:man(?:\/var)?|prod\/[a-z]+)\/[\w.-]+\.(?:jpe?g|png|webp)$/i.test(u.pathname)&&!u.search;
  if(u.hostname==='www.takaratomy.co.jp')return /^\/products\/tomica\/new\/images\/[\w/-]+\.(?:jpe?g|png|gif|webp)$/i.test(u.pathname)&&!u.search;
  if(u.hostname==='minicar.tomytec.co.jp')return u.pathname==='/common/api/image.php'&&/^\d{13}$/.test(u.searchParams.get('jancode')||'')&&/^\d{1,2}$/.test(u.searchParams.get('num')||'')&&[...u.searchParams.keys()].every(k=>['jancode','num'].includes(k));
 }catch{}
 return false;
}
