/* Service worker: cache-first para funcionar offline depois da primeira visita.
   Suba a versão do cache ao publicar mudanças. */
var CACHE = "trilha-agentica-v1";
var ARQUIVOS = [
  ".",
  "index.html",
  "assets/css/style.css",
  "assets/js/content.js",
  "assets/js/app.js",
  "manifest.webmanifest",
  "icon.svg"
];

self.addEventListener("install", function (ev) {
  ev.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ARQUIVOS); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (ev) {
  ev.waitUntil(
    caches.keys().then(function (chaves) {
      return Promise.all(chaves.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (ev) {
  if (ev.request.method !== "GET") return;
  ev.respondWith(
    caches.match(ev.request).then(function (cacheado) {
      var rede = fetch(ev.request).then(function (resp) {
        if (resp && resp.ok && new URL(ev.request.url).origin === self.location.origin) {
          var copia = resp.clone();
          caches.open(CACHE).then(function (c) { c.put(ev.request, copia); });
        }
        return resp;
      }).catch(function () { return cacheado; });
      /* Stale-while-revalidate: entrega o cache na hora e atualiza em segundo plano. */
      return cacheado || rede;
    })
  );
});
