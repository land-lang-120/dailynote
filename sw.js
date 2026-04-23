const CACHE = "dailynote-v3";

self.addEventListener("install", e => {
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))));
  self.clients.claim();
});

/* Network first — always get fresh content, fallback to cache */
self.addEventListener("fetch", e => {
  e.respondWith(
    fetch(e.request)
      .then(r => {
        var c = r.clone();
        caches.open(CACHE).then(cache => cache.put(e.request, c));
        return r;
      })
      .catch(() => caches.match(e.request).then(r => r || caches.match("/index.html")))
  );
});
