// Service worker : l'app fonctionne hors ligne après la première ouverture.
// Pour publier une mise à jour, change CACHE (ex. gc-v2) : les anciens fichiers sont remplacés.
const CACHE='gc-v3';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  // Mise en cache puis mise à jour en arrière-plan (affichage immédiat, même sans réseau)
  e.respondWith(caches.open(CACHE).then(async c=>{
    const cached=await c.match(req,{ignoreSearch:true});
    const fresh=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r}).catch(()=>null);
    if(cached){fresh;return cached}
    const r=await fresh;
    return r||(req.mode==='navigate'?c.match('./index.html'):Response.error());
  }));
});
