const PREFIX='arvore-silvia-';
const CACHE=PREFIX+'06cbe34d39bf';
const HOME=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;if(r.mode==='navigate'){e.respondWith(fetch(r).then(async res=>{if(res.ok){const c=await caches.open(CACHE);await c.put(HOME,res.clone());}return res;}).catch(()=>caches.open(CACHE).then(c=>c.match(HOME))));}else{e.respondWith(fetch(r).catch(()=>caches.open(CACHE).then(c=>c.match(r))));}});
