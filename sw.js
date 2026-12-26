const C='schematy-v1',LIB='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png',LIB+'pdf.min.js',LIB+'pdf.worker.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const keep=res=>{if(res.ok){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res};
  e.respondWith(r.url.startsWith(location.origin)
    ?fetch(r).then(keep).catch(()=>caches.match(r,{ignoreSearch:true}))
    :caches.match(r.url).then(m=>m||fetch(r).then(keep)));
});
