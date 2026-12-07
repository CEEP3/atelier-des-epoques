// Interrupteur : remplace l'ancien service worker de l'appli installée depuis GitHub Pages.
// Il efface seulement les copies hors ligne de cette appli (jamais les données du joueur),
// se retire, puis recharge les fenêtres ouvertes, qui tombent alors sur la redirection.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    for (const k of await caches.keys()) if (/^atelier-/.test(k)) await caches.delete(k);
    await self.registration.unregister();
    for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
  })());
});
