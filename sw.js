// The phone keeps the map's heavy files itself (Cache Storage), so a second opening reads them from the phone instead of
// the network: the island model (vendor/island-<fingerprint>.bin), the 3D engine and the other scripts (vendor/x.js?v=<..>),
// the app's own script and style (app/app-<..>.js), the street sand-tables' engines (tokyo/engine-<..>.js - left out until
// v15.12, the biggest of them - and tk/<city>/engine-<..>.js).
// Only files whose names carry their content's fingerprint are kept: such a file never changes, so a kept copy is always
// right, and a new build asks for new names. Pages, version.json, the sand-tables' cells and everything else go to the
// network as before (the pages' own updater, src/updater.js, stays in charge of updates). One copy per file: when a new
// fingerprint of a file is kept, the old one is dropped. build.js copies this file to the site's top (scope: the site).
const CACHE = 'jtm-files-1';
const FIXED = /\/(?:vendor|app|tokyo|tk\/[a-z]+)\/[^/?]+(?:-[0-9a-f]{10}\.[a-z0-9]+|\?v=[0-9a-f]{6,})$/;
const family = u => new URL(u).pathname.replace(/-[0-9a-f]{10}(\.[a-z0-9]+)$/, '$1');
const fixed = u => { const x = new URL(u, self.registration.scope); return x.origin === self.location.origin && FIXED.test(x.pathname + x.search) ? x : null; };

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('jtm-files-') && k !== CACHE) await caches.delete(k);   // (an older scheme's copies)
  await self.clients.claim();
})()));

async function keep(url, res) {
  try {
    const c = await caches.open(CACHE), f = family(url);
    for (const k of await c.keys()) if (k.url !== url && family(k.url) === f) await c.delete(k);
    await c.put(url, res);
  } catch (e) { }
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const x = fixed(r.url);
  if (!x) return;
  e.respondWith((async () => {
    try { const hit = await (await caches.open(CACHE)).match(x.href, { ignoreVary: true }); if (hit) return hit; } catch (err) { }
    const res = await fetch(r);
    if (res.ok && res.status === 200 && res.type === 'basic') e.waitUntil(keep(x.href, res.clone()));
    return res;
  })());
});

// a page hands over the fixed files it has just loaded, so they are kept without waiting for the next visit
self.addEventListener('message', e => {
  const list = e.data && e.data.keep;
  if (!Array.isArray(list)) return;
  e.waitUntil((async () => {
    for (const u of list.slice(0, 120)) {
      try {
        const x = fixed(u); if (!x || await (await caches.open(CACHE)).match(x.href)) continue;
        const res = await fetch(x.href);
        if (res.ok && res.status === 200) await keep(x.href, res);
      } catch (err) { }
    }
  })());
});
