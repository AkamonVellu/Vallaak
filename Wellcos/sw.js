const root=self.registration.scope,cache='ot-'+root+'-14'
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./icon.png','./manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
const req=e.request
if(req.method!=='GET'||!req.url.startsWith(root))return
const k=req.mode==='navigate'?root:req.url
if(k!==root&&!['icon.png','manifest.webmanifest'].includes(k.slice(root.length)))return
e.respondWith((async()=>{
const c=await caches.open(cache)
try{const r=await fetch(req,{cache:'no-cache'});if(r.ok&&!r.redirected){await c.put(k,r.clone());return r}return await c.match(k)||r}
catch{return await c.match(k)||Response.error()}
})())
})
