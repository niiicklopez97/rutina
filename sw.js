// Guarda la app en el móvil para abrirla sin conexión. Si cambias index.html, sube el número de versión.
const V='rutina-v16',F=['./','index.html','dibujos.js','manifest.json','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('rutina-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  if(e.request.mode==='navigate'){e.respondWith((async()=>{try{const r=await Promise.race([fetch(e.request),new Promise((_,j)=>setTimeout(j,2500))]);if(r&&r.ok)(await caches.open(V)).put('./',r.clone());return r}catch(_){return (await caches.open(V)).match('./')}})());return}
  e.respondWith(caches.open(V).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request)))});
