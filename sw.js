/* Toast Jump – Offline-Cache (Service Worker). Bei Änderungen an Dateien die Version V erhöhen. */
const V="toastjump-v1";
const FILES=["./","index.html","css/style.css","js/storage.js","js/leaderboard.js","js/game.js","assets/crunchie.png","assets/icons/icon-192.png","assets/icons/icon-512.png","assets/icons/apple-touch-icon.png","assets/icons/favicon-32.png","manifest.webmanifest"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  e.respondWith(caches.match(e.request).then(hit=>{
    const net=fetch(e.request).then(r=>{
      if(r&&r.ok&&new URL(e.request.url).origin===location.origin){const c=r.clone();caches.open(V).then(ch=>ch.put(e.request,c))}
      return r;
    }).catch(()=>hit);
    return hit||net;
  }));
});
