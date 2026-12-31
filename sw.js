self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
 if(r.method!="GET"||!(u.origin==location.origin||u.host=="www.gstatic.com"))return;
 e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open("triq").then(k=>k.put(r,c));return x}).catch(()=>caches.match(r)))});
