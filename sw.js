// أحدث نسخة من النت دائمًا، والمخزّنة فقط إذا ما في إنترنت
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open('noor').then(x=>x.put(r.url,c)))}return res}).catch(async()=>(await caches.match(r.url))||Response.error()))});
