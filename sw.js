// v22 — يمسح أي كاش قديم ويسيطر فورًا
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  try {
    const keys = await caches.keys();
    await Promise.all(keys.map(k => caches.delete(k)));
  } catch (x) {}
  try { await self.clients.claim(); } catch (x) {}
})()));
self.addEventListener('fetch', e => {});
