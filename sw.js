// Garde l'application dans le téléphone pour l'ouvrir sans internet. FILES et VERSION sont remplis à la fabrication.
const FILES = ["./assets/index-BAL2_zfj.js","./assets/index-ByzVK0M5.js","./assets/index-Vh0Aq6ir.js","./assets/index-xWcGWQxx.js","./assets/main-DG08IP52.css","./assets/main-DlIXdvKE.js","./assets/runes-BR2Zk3mT.js","./assets/sqlite3-1OfyVWLO.wasm","./assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","./assets/sqlite3-worker1-nHRrIijK.js","./assets/web-DEPqI_ns.js","./assets/web-DrhDwF_n.js","./icon-192.png","./icon-512.png","./icon.ico","./index.html","./manifest.webmanifest"];
const CACHE = 'dofus-metiers-8f6e5fe8b8b2';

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
