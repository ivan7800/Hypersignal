const PREFIX='hyper-signal-81:'+self.registration.scope+':';
const CACHE=PREFIX+'gold-2.0.0';
const FILES=['./','./index.html','./style.css','./src/platform.js','./src/main.js','./src/audio.js','./src/arcade.js','./JUGAR.html','./src/core.js','./src/render.js','./manifest.webmanifest','./icon.svg'];
const urls=new Set(FILES.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);url.search='';url.hash='';
  const key=url.href;if(!urls.has(key))return;
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(key))||fetch(e.request)));
});
