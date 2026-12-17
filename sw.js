const V='pato-rotina-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','./index.html','./treino/index.html','./financas/index.html'])).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url); if(r.method!=='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if(u.origin!==location.origin&&!font)return; /* o banco de dados nunca passa pelo cache */
  const save=x=>{if(x&&(x.ok||x.type==='opaque')){const c=x.clone();caches.open(V).then(k=>k.put(r,c));}return x;};
  if(font||/\.(jpg|png|mp3)$/.test(u.pathname)) e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)));
  else e.respondWith(fetch(r).then(save).catch(()=>caches.match(r,{ignoreSearch:true})));
});
