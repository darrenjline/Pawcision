// Keeps the app and the dog detector on the phone so it works at events with no signal.
const C='pawcision-v46',FILES=['./','index.html','pawcision.webmanifest','pawcision-star-192.png','pawcision-star-512.png','sirius-logo-white.png','sirius-logo.png','lib/tf.min.js','lib/coco-ssd.min.js','model/model.json','model/shard1.txt','model/shard2.txt','model/shard3.txt','model/shard4.txt','model/shard5.txt'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// The page itself: try the network first so updates arrive, fall back to the saved copy offline.
// Everything else (detector, libraries): use the saved copy first, it never changes.
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
  const page=e.request.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html')||u.pathname.endsWith('.webmanifest');
  const save=res=>{if(res.ok&&u.origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res};
  if(page){e.respondWith(fetch(e.request,{cache:'no-cache'}).then(save).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(save)))});
