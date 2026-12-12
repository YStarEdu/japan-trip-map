// The phone keeps the map's heavy files itself (Cache Storage), so a second opening reads them from the phone instead of
// the network: the island model (vendor/island-<fingerprint>.bin), the 3D engine and the other scripts (vendor/x.js?v=<..>),
// the app's own script and style (app/app-<..>.js), region packs, street renderer and landmarks.
// Versioned assets use cache first. Small public shell files use network first. A versioned asset is always
// right, and a new build asks for new names. Pages, version.json, the sand-tables' cells and everything else go to the
// network as before (the pages' own updater, src/updater.js, stays in charge of updates). One copy per file: when a new
// fingerprint of a file is kept, the old one is dropped. build.js copies this file to the site's top (scope: the site).
const CACHE = 'jtm-files-1';
const SHELL = 'my-journey-shell-a7128f91af-d0704d0ef0';
const ENTRY = ["index.html","map.html","manifest.webmanifest","logo.svg","icon-192.png","app/valley/b-tall.webp","app/valley/b-wide.webp","app/valley/my-journey-compact.svg","app/valley/my-journey-stacked.svg","app-165e03d783.js","journey-ddd842a460.css","app/islands/japan.webp","mini-2a8d99b2df.js"];
const scope=self.registration.scope;
// Cache only the public application shell. Never cache auth callbacks, API results,
// signed image URLs or account state. Routes and trip ids are interpreted by the page.
function assetPath(url) {
  if (!url.href.startsWith(scope)) return null;
  const path=url.pathname.slice(new URL(scope).pathname.length);
  if (!path || path==='index.html' || path==='map.html' || path==='street.html' || path==='directions.html') {
    if ([...url.searchParams.keys()].some(k=>!['embed','lang','trip','_v','city','pr','tour'].includes(k))) return null;
    return path||'index.html';
  }
  if (/^(?:logo\.svg|manifest\.webmanifest|icon-\d+\.png|app\/(?:valley|covers|islands|scenery)\/[\w.-]+\.(?:webp|svg|png|jpg))$/.test(path)) return path;
  return null;
}
async function shellFile(request,path) {
  const key=new URL(path,scope).href;
  let cache;
  try { cache=await caches.open(SHELL) } catch{}
  try {
    const r=await fetch(request);
    if(r.ok && r.status===200 && r.type==='basic' && !r.redirected && cache && (!request.url.includes('?')||path==='street.html'||path==='directions.html')) {
      try {await cache.put(key,r.clone())}catch{}
    }
    if(r.status>=500 && cache) return (await cache.match(key))||r;
    return r;
  }catch(e){
    const hit=cache && await cache.match(key);if(hit)return hit;
    if(request.mode==='navigate')return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><main style="padding:36px;font:18px/1.6 system-ui;color:#154246"><h1>My Journey</h1>Open this map online once to use it offline.<br>请联网打开一次地图后再离线使用。<p><a href="./">Back · 返回</a></p></main>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}});
    throw e;
  }
}
const FIXED = /\/(?:street-(?:worker|main)|tripsync|mini|shrine|vector|vectorworker|navigation|tour|search|map3d|models3d|region[0-9]+|atlas|app|journey|landmark-[a-z]+)-[0-9a-f]{10}\.(?:js|css|bin|webp)$|\/(?:vendor|app|tokyo|tk\/[a-z]+)\/[^/?]+(?:-[0-9a-f]{10}\.[a-z0-9]+|\?v=[0-9a-f]{6,})$/;
const family = u => new URL(u).pathname.replace(/-[0-9a-f]{10}(\.[a-z0-9]+)$/, '$1');
const fixed = u => { const x = new URL(u, self.registration.scope); return x.href.startsWith(scope) && x.origin === self.location.origin && FIXED.test(x.pathname + x.search) ? x : null; };

self.addEventListener('install', e => e.waitUntil((async()=>{
  // Preload only small, static shell files. Terrain and the atlas are kept on first use.
  try {
    const c=await caches.open(SHELL);
    await Promise.allSettled(ENTRY.map(async path=>{
      const x=new URL(path,scope);const r=await fetch(x,{cache:'no-cache'});
      if (!r.ok || r.status!==200 || r.redirected || r.type!=='basic')return;
      if(fixed(x.href))await keep(x.href,r);else await c.put(x.href,r);
    }));
  }catch{}
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if ((k.startsWith('jtm-files-') && k !== CACHE)||(k.startsWith('my-journey-shell-') && k!==SHELL)) await caches.delete(k);   // (an older scheme's copies)
  await self.clients.claim();
})()));

async function keep(url, res) {
  try {
    const c = await caches.open(CACHE), f = family(url);
    await c.put(url,res);
    // Keep the immediately preceding fingerprint for a tab still on the previous release.
    const older=(await c.keys()).filter(k=>k.url!==url && family(k.url)===f);
    for(const k of older.slice(0,-1))await c.delete(k);
  } catch (e) { }
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range')) return;
  const asset=assetPath(new URL(r.url));
  if(asset) { e.respondWith(shellFile(r,asset));return; }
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
