// Replaces the old game's service worker at /BlunderChecker/.
// Installed copies check this file for updates; when they find it, this worker
// removes the old saved pages, unregisters itself and sends open windows to the new address.
// Caches are shared with the new game on the same site, so only /BlunderChecker/ entries are removed.
const NEW = 'https://set0panda.github.io/EnPrise/';
const OLD_PATH = '/BlunderChecker/';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) {
      const cache = await caches.open(name);
      for (const req of await cache.keys()) {
        if (new URL(req.url).pathname.startsWith(OLD_PATH)) await cache.delete(req);
      }
    }
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: 'window' })) {
      const u = new URL(client.url);
      client.navigate(NEW + u.search + u.hash).catch(() => {});
    }
  })());
});
