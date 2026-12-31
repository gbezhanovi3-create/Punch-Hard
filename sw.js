const CACHE='punch-hard-v7';
const FILES=['./','./index.html','./models.js','./extras.js','./peerjs.min.js','./manifest.json','./three.min.js','./GLTFLoader.js','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('punch-hard-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// network first, cache when offline
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
