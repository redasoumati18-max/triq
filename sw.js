const CACHE = "triq-v2";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || !(u.origin === location.origin || u.host === "www.gstatic.com")) return;
  e.respondWith(
    fetch(r).then(x => {
      if (x && x.status === 200) {
        const c = x.clone();
        caches.open(CACHE).then(k => k.put(r, c));
      }
      return x;
    }).catch(() => caches.match(r))
  );
});
