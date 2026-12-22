const C='sinkhole-v12';
const F=['./','index.html','manifest.json','https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sinkhole-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
// newest copy when online, saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(caches.open(C).then(c=>fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw r;c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request,{ignoreSearch:true}))))});
