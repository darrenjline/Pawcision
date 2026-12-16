// Keeps the app and the dog detector on the phone so it works at events with no signal.
const C='pawcision-v1',FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','lib/tf.min.js','lib/coco-ssd.min.js','model/model.json','model/shard1.txt','model/shard2.txt','model/shard3.txt','model/shard4.txt','model/shard5.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res}).catch(()=>caches.match('index.html'))))});
