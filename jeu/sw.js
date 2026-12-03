// Service worker : le jeu fonctionne hors ligne. Changer VERSION à chaque mise à jour.
const VERSION = 'atelier-v1.0';
const FICHIERS = ['./', 'index.html', 'style.css', 'ui.js', 'moteur.js', 'donnees.js', 'panorama.js', 'son.js', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (ev) => {
  ev.waitUntil(caches.keys().then((cles) => Promise.all(cles.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Réseau d'abord (pour recevoir les mises à jour), cache si hors ligne.
self.addEventListener('fetch', (ev) => {
  if (ev.request.method !== 'GET') return;
  ev.respondWith(
    fetch(ev.request).then((rep) => {
      const copie = rep.clone();
      caches.open(VERSION).then((c) => c.put(ev.request, copie)).catch(() => {});
      return rep;
    }).catch(() => caches.match(ev.request).then((r) => r || caches.match('index.html'))),
  );
});
