const CACHE='xunlian-cards-v1.5.0';
const SHELL=['./','index.html','style.css?v=1.5.0','glass.css?v=1.5.0','refinement.css?v=1.5.0','app.js?v=1.5.0','navigation-glass.js?v=1.5.0','nav-physics.js?v=1.5.0','navigation-optics.js?v=1.5.0','nav-rail.js?v=1.5.0','nav-gpu.js?v=1.5.0','navigation-glass.css?v=1.5.0','vendor/liquid-glass.js','vendor/LIQUID-GLASS-LICENSE.txt','program-data.js?v=1.5.0','model.js?v=1.5.0','schedule.js','plan-content.css?v=1.5.0','assets/plan-dip.png','assets/plan-lying-triceps.png','assets/plan-y-raise.png','assets/plan-single-arm-pulldown.png','assets/plan-single-arm-row.png','assets/plan-neutral-pulldown.png','assets/plan-wide-row.png','assets/plan-cable-curl.png','assets/plan-single-leg-rdl.png','assets/plan-bulgarian.png','assets/plan-back-extension.png','assets/plan-bench-press.png','assets/plan-incline-press.png','assets/plan-goblet-squat.png','assets/plan-romanian-deadlift.png','plan-data.js?v=1.5.0','manifest.json','icon.svg','icon.svg?v=1.5.0','assets/icon-192.png?v=1.5.0','assets/icon-512.png?v=1.5.0',...['push','pull','legs'].map(k=>`assets/${k}-1.png`)];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('xunlian-cards-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
// Cache only the selected program in the background; do not download all programs on launch.
self.addEventListener('message',event=>{
  if(event.data?.type!=='cache-program'||!Array.isArray(event.data.images))return;
  const images=[...new Set(event.data.images.filter(url=>typeof url==='string'&&/^assets\/[\w-]+\.png$/.test(url)))].slice(0,60);
  event.waitUntil(caches.open(CACHE).then(cache=>Promise.allSettled(images.map(async url=>{
    if(await cache.match(url))return;
    const response=await fetch(url);if(response.ok)await cache.put(url,response);
  }))));
});
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;event.respondWith(fetch(request,{cache:'no-cache'}).then(response=>{if(response.ok){const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(request,copy)))}return response}).catch(async()=>{const cached=await caches.match(request);if(cached)return cached;if(request.mode==='navigate')return caches.match(new URL('index.html',self.registration.scope).href);return Response.error()}))});


