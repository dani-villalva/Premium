const C='mosaico-v2',SHELL=['./','index.html','style.css','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
const save=(r,x)=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x};
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('admin.html'))return;
  if(/(database|ads)\.json$/.test(u.pathname))
    e.respondWith(fetch(r).then(x=>save(r,x)).catch(()=>caches.match(r)));
  else
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>save(r,x))).catch(()=>caches.match('index.html')));
  if(!/(database|ads)\.json$/.test(u.pathname))e.waitUntil(fetch(r).then(x=>x.ok&&save(r,x)).catch(()=>{}));
});
