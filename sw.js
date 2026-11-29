const C='ftb-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png','lib/pdf-lib.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
  const heavy=/\/(ffmpeg|lib\/tesseract)\//.test(r.url)||/\/lib\/(heic2any|pdf\.min|pdf\.worker)/.test(r.url);
  e.respondWith(heavy?caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k));}return x;}))
    :fetch(r).then(x=>{const k=x.clone();caches.open(C).then(c=>c.put(r,k));return x;}).catch(()=>caches.match(r)));
});
