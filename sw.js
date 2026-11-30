// www.gojourney.be is the company website and does not use a service worker.
// This file only removes one that was installed by mistake, then removes itself.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    for (var i = 0; i < keys.length; i++) await caches.delete(keys[i]);
    await self.registration.unregister();
    var cs = await self.clients.matchAll({ type: 'window' });
    for (var j = 0; j < cs.length; j++) { try { cs[j].navigate(cs[j].url); } catch (err) {} }
  })());
});
