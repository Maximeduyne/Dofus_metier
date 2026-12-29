// Garde l'application dans le téléphone pour l'ouvrir sans internet. FILES et VERSION sont remplis à la fabrication.
const FILES = ["./assets/index-4hKWQ1AI.js","./assets/index-B5aDjzqA.js","./assets/index-BQMDqXvn.js","./assets/index-Bjbc56ig.js","./assets/main-DuxO4ioD.js","./assets/main-lg14a68h.css","./assets/runes-k8TzTk4z.js","./assets/sqlite3-1OfyVWLO.wasm","./assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","./assets/sqlite3-worker1-nHRrIijK.js","./assets/web-DK4LovQp.js","./assets/web-DVNkx9rs.js","./icon-192.png","./icon-512.png","./icon.ico","./index.html","./manifest.webmanifest"];
const CACHE = 'dofus-metiers-4d8354ac22dd';

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE)
    .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => {
  event.waitUntil(caches.keys()
    .then((names) => Promise.all(names.filter((name) => name.startsWith('dofus-metiers-') && name !== CACHE).map((name) => caches.delete(name))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const key = event.request.mode === 'navigate' ? './index.html' : event.request;
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(key)).then((hit) => hit || fetch(event.request)));
});
