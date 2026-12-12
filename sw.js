const prefix='smym-cakes:'+self.registration.scope
const cacheName=prefix+'v3'
const files=['./','./index.html','./app.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png']
self.addEventListener('install',event=>event.waitUntil(
 caches.open(cacheName).then(cache=>cache.addAll(files))
))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys()) if(k.startsWith(prefix)&&k!==cacheName) await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 event.respondWith((async()=>{
 const cache=await caches.open(cacheName)
 try{
 const res=await fetch(req)
 if(res.ok&&!res.redirected&&files.some(f=>new URL(f,self.registration.scope).href===req.url)){
 try{await cache.put(req,res.clone())}catch{}
 }
 return res
 }catch{
 return await cache.match(req,{ignoreSearch:true}) || (req.mode==='navigate' && await cache.match('./index.html')) || Response.error()
 }
 })())
})
