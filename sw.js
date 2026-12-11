// Service worker : l'app fonctionne hors ligne après la première ouverture.
// Pour publier une mise à jour, change CACHE (ex. gc-v8) : les anciens fichiers sont remplacés.
const CACHE='gc-v18';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./logo-mono.png','./logo-wordmark.png','./boutique.html','./config.js'];
// Chaque fichier est mis en cache séparément : un fichier manquant n'empêche pas les autres.
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  // Affichage immédiat depuis le cache, puis mise à jour en arrière-plan
  e.respondWith(caches.open(CACHE).then(async c=>{
    const cached=await c.match(req,{ignoreSearch:true});
    const fresh=fetch(req).then(r=>{if(r&&r.ok)c.put(req,r.clone());return r}).catch(()=>null);
    if(cached){fresh;return cached}
    const r=await fresh;
    return r||(req.mode==='navigate'?c.match('./index.html'):Response.error());
  }));
});
