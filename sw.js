// Garde l'application dans le téléphone pour l'ouvrir sans internet. FILES et VERSION sont remplis à la fabrication.
const FILES = ["./assets/index-7029Rph6.js","./assets/index-CKUL5Y57.js","./assets/index-DfcmaYCp.js","./assets/index-r6UnkJUY.js","./assets/main-CGlICu63.css","./assets/main-VAOKSyzg.js","./assets/runes-BR2Zk3mT.js","./assets/sqlite3-1OfyVWLO.wasm","./assets/sqlite3-opfs-async-proxy-DZfWh9lZ.js","./assets/sqlite3-worker1-nHRrIijK.js","./assets/web-DVPttGbq.js","./assets/web-aowXDMHX.js","./icon-192.png","./icon-512.png","./icon.ico","./index.html","./manifest.webmanifest"];
const CACHE = 'dofus-metiers-94650d7f66c4';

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
