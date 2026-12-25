/* Offline spielbar: Seite immer frisch aus dem Netz, Programm und Bilder aus dem Speicher dieser Version */
const V='gras-roller-ad02d595',L=["./","app.bin?ad02d595","bilder/balkon.webp","bilder/blumen.glb","bilder/bohlen.webp","bilder/cafe.webp","bilder/home.webp","bilder/pflanze.glb","bilder/stadt.webp","bilder/stern.webp","bilder/strand.webp","bilder/teetasse.glb","bilder/trips.webp","bilder/venedig.webp","bilder/wald.webp","bilder/wiese.webp","bilder/wueste.webp","fonts/InterTight-400-latin.woff2","fonts/InterTight-500-latin.woff2","fonts/InterTight-600-latin.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(L)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('gras-roller-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){ if(!/\/(index\.html)?$/.test(new URL(r.url).pathname))return; e.respondWith(fetch(r).then(a=>{ if(a.ok){const k=a.clone();caches.open(V).then(c=>c.put('./',k))} return a }).catch(()=>caches.match('./')))} 
  else e.respondWith(caches.match(r).then(m=>m||fetch(r))) });
