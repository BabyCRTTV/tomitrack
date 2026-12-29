const CACHE='tomitrack-v0.4.31';const ASSETS=['./','./index.html','./app.css','./app.js','./domain.js','./garage.js','./pricing-core.js','./pricing.js','./pricing-ui.js','./catalog/pricing-data.js','./catalog/prices.json','./accounts.js','./auth-config.js','./theme.js','./updates.js','./catalog.js','./catalog-ui.js','./catalog-presentation.js','./catalog-image-policy.js','./catalog/presentation-data.js','./catalog/data.js','./catalog/releases-hot-wheels.js','./catalog/releases-matchbox-early.js','./catalog/releases-matchbox-1980.js','./catalog/releases-matchbox-2009.js','./catalog/releases-tomica.js','./catalog/releases-mini-gt.js','./theme-boot.js','./vendor/supabase.js','./manifest.webmanifest','../assets/mark.svg','../assets/icon.png','../assets/brands/mini-gt.svg','../assets/brands/hot-wheels.png','../assets/brands/matchbox.jpg','../assets/brands/tomica.jpg','../assets/brands/tomica-limited-vintage.png'];
self.addEventListener('install',event=>{
  // Revalidate even recently used filenames so an upgrade cannot reuse the prior catalog header.
  const requests=ASSETS.map(path=>new Request(new URL(path,self.location.href),{cache:'reload'}));
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(requests)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('tomitrack-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Keep the installed release tables together. Prices retain their separate network refresh.
self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==location.origin)return;
  if(request.cache==='no-store' && url.pathname.endsWith('/app/catalog/prices.json')){
    event.respondWith(fetch(request));
    return;
  }
  if(!url.search && /\/app\/catalog\/(?:data|presentation-data|releases-[a-z0-9-]+)\.js$/.test(url.pathname)){
    event.respondWith(caches.open(CACHE).then(cache=>cache.match(request)).then(hit=>hit||fetch(request)));
    return;
  }
  event.respondWith(fetch(request).then(response=>{
    if(response.ok){
      const copy=response.clone();
      caches.open(CACHE).then(cache=>cache.put(request,copy));
    }
    return response;
  }).catch(()=>caches.match(request).then(hit=>hit||new Response('Offline',{status:503}))));
});
