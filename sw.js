const V='cheap-fares-1',SHELL=['./','manifest.webmanifest','icon-192.png','apple-touch-icon.png','fares.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const keep=(q,r)=>{if(r.ok){const x=r.clone();caches.open(V).then(c=>c.put(q,x))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>keep(q,r))));
  if(u.origin!==location.origin)return;
  const k=q.mode==='navigate'?'./':q; // newest version first, saved copy when offline
  e.respondWith(fetch(q).then(r=>keep(k,r)).catch(()=>caches.match(k,{ignoreSearch:true})))});
