// Tres Bandas: guarda la app en el teléfono para que funcione sin señal.
// v1: primero lo guardado (abre al instante) y en segundo plano baja la versión nueva.
const CACHE = "tres-bandas-v1";
const ARCHIVOS = ["./", "index.html", "manifest.webmanifest", "icono-180.png", "icono-192.png", "icono-512.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("tres-bandas-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  const red = fetch(e.request).then(r => { if (r.ok) caches.open(CACHE).then(c => c.put(e.request, r.clone())); return r; });
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(g => g || red.catch(() => caches.match("index.html"))));
  e.waitUntil(red.catch(() => { }));
});
