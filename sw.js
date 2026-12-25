// The phone keeps the map's heavy files itself (Cache Storage), so a second opening reads them from the phone instead of
// the network: the island model (vendor/island-<fingerprint>.bin), the 3D engine and the other scripts (vendor/x.js?v=<..>),
// the app's own script and style (app/app-<..>.js), region packs, street renderer and landmarks.
// Versioned assets use cache first. Small public shell files use network first. A versioned asset is always
// right, and a new build asks for new names. Pages, version.json, the sand-tables' cells and everything else go to the
// network as before (the pages' own updater, src/updater.js, stays in charge of updates). One copy per file: when a new
// fingerprint of a file is kept, the old one is dropped. build.js copies this file to the site's top (scope: the site).
const CACHE = 'jtm-files-1';
const SHELL = 'my-journey-shell-f5c26eebda-5d1147677a';
const ENTRY = ["index.html","map.html","manifest.webmanifest","logo.svg","icon-192.png","app/night/JP-day-800.webp","app/night/JP-day-1280.webp","app/app-5c081ea8ef.js","app/journey-b36fbad5ec.css","mini-5a3b56bba4.js","three-91252ea9c5.js"];
const MAP_ENTRY = ["vendor/leaflet.css?v=a783710282","vendor/MarkerCluster.css?v=614dea0a98","vendor/tripsync-949dae6377.js","vendor/leaflet.js?v=db49d009c8","vendor/leaflet.markercluster.js?v=1e4e1d2297","vendor/anime.min.js?v=b5ce1be3c3","vendor/map3d.js?v=c5aca0ee94","vendor/clouds3d.js?v=6032522678","vendor/models3d.js?v=f561f7223c","vendor/island3d.js?v=d1bf52169c","cumulus-15b527241c.webp","ocean-cd0e4d483a.webp","japan-am-5ed52138dc.webp","japan-dawn-84c7cd7c3b.webp","japan-day-c2d0993b31.webp","japan-dusk-3c2fc46a8c.webp","japan-night-d33a42a3e1.webp","japan-pm-32f0a1ae36.webp","street.html","landmark-hakodate-dcf7ee0111.bin","landmark-hiroshima-d45344df1f.bin","landmark-ishigaki-998d39d100.bin","landmark-kagoshima-cc985063a9.bin","landmark-kanazawa-c244206465.bin","landmark-kyoto-1be4e3c210.bin","landmark-nagoya-21f68d3970.bin","landmark-naha-63826fd291.bin","landmark-nara-44313cde6c.bin","landmark-osaka-2d80ab762c.bin","landmark-sapporotower-b365bfe2f2.bin","landmark-sensoji-e3c924394a.bin","landmark-shibuya-fbdc6a9327.bin","landmark-sky-84295dc0c0.bin","landmark-station-0a1dd2e9fa.bin","landmark-tower-459255b017.bin","street-main-c89d1c6e46.js","street-worker-f5024ecca4.js"];
const RESUME_ENTRY = ["atlas-6cd89573cd.js","countries-678f4dbda4.js","foliage-8ba9ce8e63.js","ground-0bbeb77507.js","landmark-empire-484c60a4fb.bin","landmark-hakodate-dcf7ee0111.bin","landmark-hiroshima-d45344df1f.bin","landmark-ishigaki-998d39d100.bin","landmark-kagoshima-cc985063a9.bin","landmark-kanazawa-c244206465.bin","landmark-kyoto-1be4e3c210.bin","landmark-nagoya-21f68d3970.bin","landmark-naha-63826fd291.bin","landmark-nara-44313cde6c.bin","landmark-osaka-2d80ab762c.bin","landmark-paris-5b21dd3dab.bin","landmark-sapporotower-b365bfe2f2.bin","landmark-sensoji-e3c924394a.bin","landmark-shibuya-fbdc6a9327.bin","landmark-sky-84295dc0c0.bin","landmark-station-0a1dd2e9fa.bin","landmark-toronto-e9a59d7764.bin","landmark-tower-459255b017.bin","region0-9cab2ff2e8.bin","region1-df96e3c1de.bin","region10-a9d404a0f5.bin","region11-b9825ad4eb.bin","region12-6f4e727d35.bin","region13-f47a4e4cea.bin","region14-e4d4b9a2f4.bin","region15-b08e5b482e.bin","region16-10c976a000.bin","region17-cd7da8745d.bin","region18-694bc5fb3a.bin","region19-1b664d518e.bin","region2-6feac68c82.bin","region20-db13526d6c.bin","region21-5e0b886050.bin","region22-51d52124bb.bin","region23-2498c95026.bin","region24-ef5eda7c0d.bin","region25-d48f6a543f.bin","region26-cdd2706331.bin","region27-774f60f532.bin","region28-9f63bcddf3.bin","region29-9d0eab6c8d.bin","region3-877a55c2f6.bin","region30-414cf11330.bin","region31-004592db01.bin","region32-2367c2930a.bin","region33-baf7c2e57d.bin","region34-0088b2c603.bin","region35-1918041d68.bin","region36-82979a5002.bin","region37-e48bababfe.bin","region38-037bd77830.bin","region39-cd7b6351ef.bin","region4-c5e96e681f.bin","region40-b6efc67a1f.bin","region5-2ae50b036e.bin","region6-74ae8c1bde.bin","region7-6e6b86a139.bin","region8-74b825eb53.bin","region9-1f00e248f2.bin","stamps-1b9c68b8f3.js","vendor/island-3f97410241.bin","detail-face14-23e95d87f7.webp","detail-face15-ad1b361114.webp","detail-face16-528b6d8ded.webp","detail-grassc-c84a61e196.webp","detail-grassn-cede26ab83.webp","detail-rockc-e1391dd693.webp","detail-rockn-c8939a85fc.webp"];
const REGION_CODES = {"region0-9cab2ff2e8.bin":["US"],"region1-df96e3c1de.bin":["CA","AI"],"region10-a9d404a0f5.bin":["IT","BA","DO","AL","GW","UM"],"region11-b9825ad4eb.bin":["AU","NI","UZ","MS","WS","CX"],"region12-6f4e727d35.bin":["MX","ZM","ME","DK","AE","JE"],"region13-f47a4e4cea.bin":["IR","SJ","ER","SB","TG","BM"],"region14-e4d4b9a2f4.bin":["ZW","GA","GF","JO","BN","LC","SX"],"region15-b08e5b482e.bin":["ID","SD","IE","YT","IL","MH","TC"],"region16-10c976a000.bin":["TZ","MG","PG","OM","SS","SM","TF"],"region17-cd7da8745d.bin":["TR","LY","LB","GY","TM","TK","IO"],"region18-694bc5fb3a.bin":["GB","NP","XK","BI","AD","JM","KN"],"region19-1b664d518e.bin":["PE","AT","CM","SK","EE","MQ","BQ"],"region2-6feac68c82.bin":["RU","LI","NR"],"region20-db13526d6c.bin":["AZ","BT","CH","HM","BV","MC","KY"],"region21-5e0b886050.bin":["ET","SY","GE","CG","MP","CY","VA"],"region22-51d52124bb.bin":["UA","KP","CZ","PA","LV","IM","CC"],"region23-2498c95026.bin":["ES","KE","MZ","LS","AS","FJ","GS"],"region24-ef5eda7c0d.bin":["TJ","IS","DJ","TN","FO","LU","MF"],"region25-d48f6a543f.bin":["DZ","SE","HR","MY","HK","TL","GM"],"region26-cdd2706331.bin":["PL","TH","NA","SI","MD","AG","GG"],"region27-774f60f532.bin":["YE","MN","UY","LR","VG","SG","BB"],"region28-9f63bcddf3.bin":["EG","KG","BY","LK","SN","PR"],"region29-9d0eab6c8d.bin":["PK","IQ","GH","SR","CV","NU","MV"],"region3-877a55c2f6.bin":["IN","KM","GQ"],"region30-414cf11330.bin":["JP","GR","TW","PY","PS","ST","SC"],"region31-004592db01.bin":["CO","SA","VN","MK","BZ","VI","AW"],"region32-2367c2930a.bin":["VE","NO","KH","SL","RW","BH"],"region33-baf7c2e57d.bin":["CL","PH","RS","CU","DM","PW"],"region34-0088b2c603.bin":["BO","UG","MW","NE","GP","SH"],"region35-1918041d68.bin":["ZA","CI","BD","ML","BJ","NC","CW"],"region36-82979a5002.bin":["CD","FI","HN","BF","BW","PM","MO"],"region37-e48bababfe.bin":["NG","RO","MA","SO","PT","KI","WF"],"region38-037bd77830.bin":["AF","BG","KR","SZ","GI","GU","BL"],"region39-cd7b6351ef.bin":["AO","AR","TD","MR","LT","TV","NF"],"region4-c5e96e681f.bin":["CN","HT","KW","BS"],"region40-b6efc67a1f.bin":["GT","KZ","RE","AM","VU","EH"],"region5-2ae50b036e.bin":["BR","SV","EC","PN","MT"],"region6-74ae8c1bde.bin":["FR","MM","NL","MU","CK","GD"],"region7-6e6b86a139.bin":["DE","TT","CF","PF","FK","QA"],"region8-74b825eb53.bin":["GL","LA","BE","NZ","VC","FM"],"region9-1f00e248f2.bin":["AQ","GN","HU","CR","TO","AX"]};
// Only bundled public JPEGs. Never prefetch them or cache personal media.
const venuePhotos=new Map([["photo-6e2c3387b2.jpg","6e2c3387b2809c0b0dcd7d56e8f9b6aa48ca8b779252a215feb4066afd48aadf"],["photo-e421fe6fd7.jpg","e421fe6fd703009d36c4642d861f9b8d700fe2b65ce3456f1918baaa25282ced"],["photo-5960ccefa5.jpg","5960ccefa58931fd2b8166e0ac8840c1707782b47293be980ad15663b36ffddd"],["photo-1af362286b.jpg","1af362286bc990a9dcca415877502852749d0d9376db1d2b015d3507cac060fd"],["photo-a38ac700fb.jpg","a38ac700fb7c1b809d61121974aed676c2c71d46689e8ecb919ef8894302f393"],["photo-f76cd74358.jpg","f76cd74358e5024a2e6c2b98d97304b5cbeb86a33ce815ff7cd371ab5f6c65da"],["photo-331a24feb1.jpg","331a24feb169e3f6abade787d195c629cd6f29d144cecf28981d563236c9a57d"],["photo-1716153daa.jpg","1716153daa887387848c4143fe29ab707a1c4a52a5dcba80a755dbce0d56dee5"],["photo-7f198dd7db.jpg","7f198dd7db7b737fa1a27456a2d76bb05f0f0ca0e274133ab6e2ad8fb359c9fe"],["photo-b1c8327df6.jpg","b1c8327df6c9b616d192c3e458ca9b75eefc488a04997213a833ed5af2fde733"],["photo-a6ec4efdeb.jpg","a6ec4efdeb3044c6641062ed3f9eb68b73b5cd110a92e8f709f669e73ee539d1"],["photo-702cc0f02c.jpg","702cc0f02c29d57cc5a786affdde765a3b7f93bea4d5cd1db77fb64d858dad1d"],["photo-6ccb7328ad.jpg","6ccb7328ad2719e0299233649e55095c5ffac06274fc744a3cdcc5bbd27329d0"],["photo-68573d1682.jpg","68573d168257b360099e793afeca55b3ed51f3cdf7408c4f8d3ea86508f74c93"],["photo-716616a1b4.jpg","716616a1b4bdf1ae7fd24ab81e7fc721939ae63b0358ae1d443ce2f31d96181a"],["photo-2c34643993.jpg","2c34643993f93e7d049f080528663f77ca17c1f56415ab73b248b9fe19ed8121"],["photo-eadfc3ba3d.jpg","eadfc3ba3d86b86590d15531b920d16f35533a2e9d57bba9b992cdc850f96b15"],["photo-00024d1a1c.jpg","00024d1a1c16fcc6be8f72be143b7de4d687670956957766c59e1c01750a8e69"],["photo-3399ecf7a7.jpg","3399ecf7a791bbe7a9b47529c31c3e478b8be62fd3f4f06db216c25da8163661"],["photo-826d231757.jpg","826d231757ca411a8fc6ea5f4c0068c32deb63c5b27faa012dbf539eec2030e5"],["photo-e5373267ee.jpg","e5373267ee11d0db2a7489761677951cc9f4916264f517bbfee15a7ee3b50667"],["photo-4d6474972a.jpg","4d6474972a66d8256f2c8e83c7312ae9722810bb64ea27f41210ddaecf2bb563"],["photo-dd2665a8f0.jpg","dd2665a8f05d547e39d423f5b617d67bc0acba06a0ac6e430e239c1f6f5afcca"],["photo-f09688e59a.jpg","f09688e59a4967437080cf6324faa8c24ee9e1bee3063807940069173ccd5430"],["photo-69decbc66d.jpg","69decbc66d916f23b1befb133f3d416beaaaea753f1b33eeeef7e2446bdb2d61"],["photo-ee771f35ab.jpg","ee771f35abaa86fc3db66d4b8e2ee7444db5c3b26ca64d4467ff256d24a87e73"],["photo-ffe3a923b3.jpg","ffe3a923b37bed03ab45f68a00255bd1e0b09b0aff3d7faa5e2e62724af2fc1d"],["photo-ab17ab136b.jpg","ab17ab136b9a68b9866a10eb751928bbbe8a501a841fafc94f63fe698336bab0"],["photo-bc7f49f5ed.jpg","bc7f49f5ed5c8f3fa1dcb4ef85c74d546fed7778a129e06916865ace333c1ecf"],["photo-90d889cf32.jpg","90d889cf327838c845ed3e8caddd26445f8ad15d07b507f86709cdaedf4f47ad"],["photo-ec2b38e783.jpg","ec2b38e7832836963b66eba8a1bb85941bb7c2b59ab85e01d771dbda7ae04dfe"],["photo-b139645113.jpg","b139645113159eb022db2d1d827117a2ba4cc7ef9fd0df229471d9fb0eda273c"],["photo-5754f1c324.jpg","5754f1c32411c2db3808c5fa543b66d269db9b727857994e5bec3d38610642d3"],["photo-cd9cf0e810.jpg","cd9cf0e810ca4bbeda9742be92c13df88d95c17bda08f63f7e646a5cad4006c0"],["photo-23366ce1d7.jpg","23366ce1d7cbbee60f75085ef06a4fc3899410f43bc075d5c1f13a77f13690b4"],["photo-2d5cf40f60.jpg","2d5cf40f60a15a78e93db6b05d3c6728fb99e3c2982c91d44d414e4d2b16c8cd"],["photo-6ecbc04cc8.jpg","6ecbc04cc899ea9266bb3dd0e80f80747b6ffb018de799c89ba52d9722f8a7f5"],["photo-5af9482b63.jpg","5af9482b63f5f024d2b29fc28a8b47f723450a1abc4e1efe62ddaeebdcb19d1c"],["photo-0ccf302bd1.jpg","0ccf302bd1f1ec8484eaa7f514bbd97f1a6c10b577261281f823bf9098662227"],["photo-3beca22d9b.jpg","3beca22d9b77cca220c7f74d32a8b69d74dd4bd759bb3063ddbdc71af67d7919"],["photo-d6d44278ed.jpg","d6d44278ed8889631f8d6adef41ce4693fe557b65744eb87cea12bc9fda7ce3e"],["photo-c8d1a14636.jpg","c8d1a146362b8593da8380d92b0452484bf4ddb6207af3e717daa0c763d43422"],["photo-ee0101e0ac.jpg","ee0101e0acdf6a23359c6c01ee6841f8d0b9b11568a638bc5bd3d8b1473036fa"]]);
const scope=self.registration.scope;
const versions=SHELL.slice('my-journey-shell-'.length).split('-');
async function pairedPage(path,response) {
  // A newer page may already be served while its matching scripts are still
  // in flight. Keep the known-good offline documents until activation.
  if(path==='street.html'){
    const main=MAP_ENTRY.find(p=>p.startsWith('street-main-'));
    return !!main && (await response.clone().text()).includes('"'+main+'"');
  }
  if(path!=='index.html'&&path!=='map.html')return true;
  const version=versions[path==='index.html'?0:1];
  // The build's number stands in the page's first lines (src/updater.js). The rest of a megabyte is read only if it is not there.
  const reader=response.clone().body?.getReader?.();
  if(reader){
    try{
      const {value}=await reader.read();
      reader.cancel().catch(()=>{});
      if(value&&new TextDecoder().decode(value).includes(version))return true;
    }catch{}
  }
  return (await response.clone().text()).includes(version);
}
// Cache only the public application shell. Never cache auth callbacks, API results,
// signed image URLs or account state. Routes and trip ids are interpreted by the page.
function assetPath(url) {
  if (!url.href.startsWith(scope)) return null;
  const path=url.pathname.slice(new URL(scope).pathname.length);
  if (!path || path==='index.html' || path==='map.html' || path==='street.html' || path==='directions.html') {
    if ([...url.searchParams.keys()].some(k=>!['embed','lang','trip','_v','city','pr','tour'].includes(k))) return null;
    return path||'index.html';
  }
  if (/^(?:logo\.svg|manifest\.webmanifest|icon-\d+\.png|app\/(?:night|covers|islands|scenery)\/[\w.-]+\.(?:webp|svg|png|jpg))$/.test(path)) return path;
  return null;
}
async function shellFile(request,path) {
  const key=new URL(path,scope).href;
  let cache;
  try { cache=await caches.open(SHELL) } catch{}
  const cached=async()=>{try{return await cache?.match(key)}catch{return null}};
  if(cache && path==='index.html' && request.mode==='navigate' && request.cache==='default' &&
     !new URL(request.url).search){
    try{
      const [hit,ready]=await Promise.all([cache.match(key),cache.match(marker)]);
      if(ready&&hit&&usable(key,hit)&&await pairedPage(path,hit))return hit;
    }catch{}
  }
  // The map in the app's frame is the paired, static installation: one page for every trip, which reads its own address. It is
  // opened from the phone at once. Updates, reloads and callbacks keep their network path, and a newer build still
  // arrives with the app's own page (src/updater.js).
  if(cache && path==='map.html' && request.mode==='navigate' && request.cache==='default' &&
     /^\?(?:trip=[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}&)?embed=1$/.test(new URL(request.url).search)){
    try {
      const hit=await cache.match(key);
      if(hit && await pairedPage(path,hit))return hit;
    } catch {}
  }
  try {
    const r=await fetch(request);
    if(usable(key,r) && cache) {
      if(!await pairedPage(path,r)){
        // Serve a consistent app until the candidate can actually activate.
        const previous=await cached();
        if(previous){
          // Release the unused response after checking the document version.
          r.body?.cancel().catch(()=>{});
          // The document checks version.json and starts the registration update.
          // Do not start another update job from an outstanding navigation.
          return previous;
        }
      }else if(!request.url.includes('?')||path==='street.html'||path==='directions.html'){
        try {await cache.put(key,r.clone())}catch{}
      }
    }
    if(r.status>=500 && cache) return (await cached())||r;
    return r;
  }catch(e){
    const hit=await cached();if(hit)return hit;
    if(request.mode==='navigate')return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><main style="padding:36px;font:18px/1.6 system-ui;color:#154246"><h1>My Journey</h1>Open this map online once to use it offline.<br>请联网打开一次地图后再离线使用。<p><a href="./">Back · 返回</a></p></main>',{status:503,headers:{'Content-Type':'text/html;charset=utf-8'}});
    throw e;
  }
}
const FIXED = /^\/detail-(?:grass[cn]|rock[cn]|face\d+)-[a-f0-9]{10}\.webp$|^\/fields-[a-f0-9]{10}\.jpg$|^\/(?:street-(?:worker|main)|tripsync|craftca|craftjp|boardjp|sculpture|boardeg|boardgb|boardch|boardde|boardnl|boardfr|boardsg|boardit|mini|countries|stamps|signs|three|island|island3d|clouds3d|ocean|cumulus|foliage|vector|vectorworker|navigation|tour|search|map3d|models3d|region[0-9]+|atlas|ground|app|journey|landmark-[a-z]+|japan-[a-z]+)-[0-9a-f]{10}\.(?:js|css|bin|webp)$|^\/(?:vendor|app)\/[^/?]+(?:-[0-9a-f]{10}\.[a-z0-9]+|\?v=[0-9a-f]{6,})$/;
const family = u => new URL(u).pathname.replace(/-[0-9a-f]{10}(\.[a-z0-9]+)$/, '$1');
const fixed = u => { const x = new URL(u, self.registration.scope); return x.href.startsWith(scope) && x.origin === self.location.origin && FIXED.test('/'+x.href.slice(scope.length)) ? x : null; };

// Some hosts answer a missing asset with their HTML error page and status 200.
// Reject this on both read and write, including hits from an older worker.
function usable(url,r){
  if(!r || r.status!==200 || r.redirected || r.type!=='basic')return false;
  const mime=r.headers?.get('content-type')?.split(';',1)[0].trim().toLowerCase();
  if(!mime)return true;
  const path=new URL(url,scope).pathname;
  if(path.endsWith('.html'))return mime==='text/html' || mime==='application/xhtml+xml';
  if(path.endsWith('.js'))return /^(?:application|text)\/(?:x-)?(?:java|ecma)script$/.test(mime);
  if(path.endsWith('.css'))return mime==='text/css';
  return mime!=='text/html' && mime!=='application/xhtml+xml';
}
// A 200 fallback may also be fresh in the HTTP cache. Bypass it once for
// a mismatched response, without retrying genuine outages or redirects.
async function fetchAsset(input,options){
  const response=await fetch(input,options);
  const url=input.url || input;
  if(response.status!==200 || response.redirected || response.type!=='basic' ||
     usable(url,response) || options?.cache==='reload')return response;
  response.body?.cancel().catch(()=>{});
  return fetch(input,{...options,cache:'reload'});
}
const islandAsset=path=>/^(?:vendor\/)?island-[a-f0-9]{10}\.bin$/.test(path);
async function validModel(path,response){
  const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',await response.clone().arrayBuffer()));
  const id=Array.from(digest.slice(0,5),b=>b.toString(16).padStart(2,'0')).join('');
  return path.endsWith('-'+id+(path.startsWith('countries-')?'.js':'.bin'));
}
async function stored(cache,url){
  const response=await cache.match(url,{ignoreVary:true});
  return usable(url,response)?response:null;
}

// Cache names are origin-wide. Serialize the short shell commit and
// cleanup, never network I/O. With no Web Locks, leave an empty name
// in place rather than deleting a different install's new entries.
const lockShell=(name,work)=>self.navigator?.locks
  ? self.navigator.locks.request(name,()=>work(true)) : work(false);
const marker=new URL('.ready',scope).href;
const required=/^(?:index\.html|map\.html|(?:app\/)?(?:app|journey|three|mini)-[a-f0-9]{10}\.(?:js|css))$/;
// (pictures that only earlier releases had: the train cover, until December 2026. Nothing here serves them, they are cleared)
const former=url=>url.startsWith(scope) && /^app\/valley\/[\w.-]+$/.test(url.slice(scope.length));
async function discardShell(name,c,locked,preserve){
  const keys=await c.keys();
  const ours=keys.filter(k=>!preserve?.has(k.url) && (k.url===marker || former(k.url) || assetPath(new URL(k.url))));
  await Promise.allSettled(ours.map(k=>c.delete(k.url)));
  if(locked && !(await c.keys()).length)await caches.delete(name);
}

self.addEventListener('install', e => e.waitUntil((async()=>{
  // Do not advertise the next cache to legacy tabs while assets are in flight.
  // The current worker must retain its files even after several failed installs.
  const files=await caches.open(CACHE);
  // Preserve the ability to enter Japan offline across fingerprint
  // changes, but never fetch its scripts on a user's first install.
  const keys=(await files.keys()).filter(k=>fixed(k.url));
  const visited=keys.some(k=>
    /\/(?:vendor\/map3d|map3d-[a-f\d]{10})\.js$/.test(new URL(k.url).pathname));
  // A new app may reference a changed atlas even when the user is on
  // the cover. Keep visited assets working without warming a fresh device.
  const used=new Set(keys.map(k=>family(k.url)));
  // A region file can split across several new packs. Inspect obsolete
  // local packs one at a time and reuse current fingerprints without decoding.
  const countries=new Set();
  for(const k of keys){
    const name=k.url.slice(scope.length);
    if(!/^region\d+-[a-f\d]{10}\.bin$/.test(name) || REGION_CODES[name])continue;
    const hit=await files.match(k.url,{ignoreVary:true});
    if(!hit)continue;
    let data;
    try {data=await hit.json()} catch {continue} // Unreadable data was not usable offline.
    for(const code of Object.keys(data||{}))if(Array.isArray(data[code]))countries.add(code);
  }
  // The previous Japan binary included the full-size materials. Keep the
  // same offline zoom quality on migration without warming a fresh device.
  const bundled=keys.some(k=>new URL(k.url).pathname.endsWith('/island-9867f171f9.bin'));
  // A previously installed single miniature bundle contained all 250
  // destinations. Retain that offline coverage in the split release.
  let previousBoard=false;
  for(const k of keys){
    if(!/\/mini-[a-f0-9]{10}\.js$/.test(new URL(k.url).pathname))continue;
    // Old single bundles do not export the shared board foundation.
    // A fresh JP-only installation should not need the world download.
    const mini=await files.match(k.url,{ignoreVary:true});
    if(mini && !(await mini.text()).includes('as foundation')){previousBoard=true;break}
  }
  const resume=RESUME_ENTRY.filter(p=>REGION_CODES[p]
    ? REGION_CODES[p].some(c=>countries.has(c))
    : (previousBoard && p.startsWith('countries-')) || (bundled && p.startsWith('detail-')) || used.has(family(new URL(p,scope))));
  // Independent street displays need their paired document, worker
  // and renderer. Retain only landmarks the device has already seen.
  const street=keys.some(k=>/\/street-main-[a-f\d]{10}\.js$/.test(new URL(k.url).pathname));
  const map=visited ? MAP_ENTRY : street ? MAP_ENTRY.filter(p=>p.startsWith('street')) : [];
  // Optional cover files warm after control. A slow image must not delay
  // activation or consume the space needed for a commit marker.
  const paths=[...new Set(ENTRY.filter(p=>required.test(p)).concat(map,resume))];
  const initial=new Set(keys.map(k=>k.url)),added=[];
  const rollback=()=>Promise.allSettled(added.map(url=>files.delete(url)));
  const fetched=await Promise.allSettled(paths.map(async path=>{
    const x=new URL(path,scope), hashed=fixed(x.href);
    if(path!=='street.html' && MAP_ENTRY.includes(path) && !hashed)throw Error('Invalid map module');
    const cached=hashed&&await stored(files,x.href);
    // Older workers could store a truncated 200 under a new model name.
    if(cached && (!islandAsset(path)||await validModel(path,cached)))return;
    // Never validate the same immutable module twice when the foreground
    // page just fetched it. HTML still needs the matching revision check.
    const r=await fetchAsset(x,{cache:cached?'reload':hashed?'default':'no-cache',priority:'low'});
    if(!usable(x.href,r))throw Error(path);
    if(!await pairedPage(path,r))throw Error('Stale shell');
    // Replacing the only offline copy of a country's full model is
    // transactional. A truncated 200 must not promote a broken revision.
    if((islandAsset(path)||/^countries-[a-f0-9]{10}\.js$/.test(path)) &&
       !await validModel(path,r))throw Error('Invalid offline model');
    // A 200 HTML fallback or mismatched pack cannot replace a working map.
    if(REGION_CODES[path]){
      const data=await r.clone().json();
      if(!REGION_CODES[path].every(c=>Array.isArray(data[c]) && data[c].length===(c==='JP'?7:8)))throw Error('Invalid offline region');
    }
    if(hashed){
      // A foreground tab may have populated this URL during the fetch.
      const concurrent=await stored(files,x.href);
      if(concurrent && (!islandAsset(path)||await validModel(path,concurrent)))return;
      await files.put(x.href,r);
      if(!initial.has(x.href))added.push(x.href);
    }else return {path,url:x.href,response:r}; // pairedPage has drained the document clone.
  }));
  try {
    if(fetched.some(r=>r.status==='rejected'))throw Error('Incomplete update');
    await lockShell(SHELL,async locked=>{
      const c=await caches.open(SHELL);
      const prior=new Set((await c.keys()).map(k=>k.url)),changed=new Map(),deferred=[];
      try {
        const stored=await Promise.allSettled(fetched.map(async ({value})=>{
          if(!value)return;
          const {url,path,response}=value;
          if(prior.has(url)){
            // The last write may fail and permission to restore may
            // remain denied. Keep any already paired document intact.
            const old=await c.match(url);
            if(old?.status===200 && await pairedPage(path,old)){
              deferred.push(value);return;
            }
            if(old)changed.set(url,old);
          }
          await c.put(url,response);
        }));
        if(stored.some(r=>r.status==='rejected'))throw Error('Incomplete shell');
        await c.put(marker,new Response('1'));
      } catch(e) {
        await discardShell(SHELL,c,locked,prior).catch(()=>{});
        await Promise.allSettled([...changed].map(([url,r])=>c.put(url,r)));
        throw e;
      }
      await Promise.allSettled(deferred.map(({url,response})=>c.put(url,response)));
    });
  } catch(e) {
    await rollback();
    throw e;
  }
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  await self.clients.claim();
  // Remove only our entries in known older releases. Never drop another
  // path's assets, an unknown cache, or a shared jtm-files-* store.
  try {
    for(const name of await caches.keys()){
      if(name!==SHELL && /^my-journey-shell-[a-f\d]{10}-[a-f\d]{10}$/.test(name)){
        await lockShell(name,async locked=>discardShell(name,await caches.open(name),locked)).catch(()=>{});
      }
    }
  } catch {}
  // Prune superseded fingerprints only once the replacement has activated.
  try {
    const files=await caches.open(CACHE), all=await files.keys(), keys=all.filter(k=>fixed(k.url));
    const held=new Set(keys.map(k=>k.url));
    for(const request of all){
      if(!request.url.startsWith(scope))continue;
      const path=request.url.slice(scope.length);
      if(/^photo-[a-f0-9]{10}\.jpg$/.test(path)&&!venuePhotos.has(path))await files.delete(request);
    }
    for(const path of [...ENTRY,...MAP_ENTRY,...RESUME_ENTRY]){
      const current=fixed(path);
      if(!current || !held.has(current.href))continue;
      const older=keys.filter(k=>k.url!==current.href && family(k.url)===family(current.href));
      for(const k of older.slice(0,-1))await files.delete(k);
    }
  } catch {}

})()));

async function keep(url, res,required=false) {
  try {
    const path=url.slice(scope.length);
    if(islandAsset(path)&&!await validModel(path,res))throw Error('Incomplete Japan download');
    const c = await caches.open(CACHE), f = family(url);
    await c.put(url,res);
    // Keep the immediately preceding fingerprint for a tab still on the previous release.
    const older=(await c.keys()).filter(k=>k.url!==url && fixed(k.url) && family(k.url)===f);
    for(const k of older.slice(0,-1))await c.delete(k);
  } catch (e) {if(required)throw e}
}

async function publicPhoto(request,hash){
  const valid=async (response,cached=false)=>{
    // Clean copies created below are "default" responses in Cache Storage.
    if(response.status!==200||response.redirected||!(response.type==='basic'||cached&&response.type==='default'))return false;
    if(!/^image\/jpeg(?:;|$)/i.test(response.headers.get('content-type')||'')||Number(response.headers.get('content-length'))>160000)return false;
    if(/\b(?:no-store|private)\b/i.test(response.headers.get('cache-control')||''))return false;
    const bytes=await response.clone().arrayBuffer();
    if(bytes.byteLength>160000)return false;
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes));
    return Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')===hash
  };
  let store;
  try{
    store=await caches.open(CACHE);
    const hit=await store.match(request.url);
    if(hit&&await valid(hit,true))return hit;
    if(hit)await store.delete(request.url)
  }catch{}
  const response=await fetch(request);
  // Store a clean copy without cookies, request metadata or response-specific headers.
  try{
    if(store&&await valid(response)){
      const copy=new Response(response.clone().body,{headers:{'Content-Type':'image/jpeg'}});
      await store.put(request.url,copy)
    }
  }catch{}
  return response
}
// One-shot handoff from an installed share target. No post text in a URL,
// persistent cache, server logs or an account before explicit confirmation.
const pendingShares=new Map();
async function receiveShare(r){
 const fallback=()=>Response.redirect(scope+'#/capture',303);
 try{
  if(r.headers.get('sec-fetch-site')==='cross-site'||r.mode!=='navigate'||!/^application\/x-www-form-urlencoded(?:;|$)/i.test(r.headers.get('content-type')||'')||
    Number(r.headers.get('content-length'))>52000)return fallback();
  const data=await r.formData();
  const [title,text,url]=['title','text','url'].map(key=>String(data.get(key)||'').trim());
  // Some share sheets put the title in its own field and only the
  // short link in text. Keep it inside the one-shot handoff.
  const linkOnly=/^https:\/\/(?:(?:www|m)\.)?(?:xhslink|xiaohongshu|rednote)\.com\/\S+$/i.test(text);
  const caption=linkOnly&&(!url||url===text)&&title.length<640&&!/(?:https?:|www\.)/i.test(title)?title:'';
  const body=[caption,text||title,url&&!text.includes(url)?url:''].filter(Boolean).join('\n');
  if(!body||body.length>=4096)return fallback();
  const token=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('');
  if(pendingShares.size>=5)pendingShares.delete(pendingShares.keys().next().value);
  pendingShares.set(token,{body,expires:Date.now()+60000});
  setTimeout(()=>pendingShares.delete(token),60000);
  return Response.redirect(scope+'#/capture/'+token,303)
 }catch{return fallback()}
}
self.addEventListener('message',e=>{
 const token=e.data?.takeShare;
 if(!/^[a-f0-9]{32}$/.test(token||'')||!e.ports?.[0]||!e.source?.url?.startsWith(scope))return;
 const item=pendingShares.get(token);
 pendingShares.delete(token);
 e.ports[0].postMessage(item&&Date.now()<item.expires?item.body:'')
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if(r.method==='POST'&&r.url===scope+'share-place'){e.respondWith(receiveShare(r));return}
  if (r.method !== 'GET' || r.headers.has('range')) return;
  if(r.destination==='image'&&r.url.startsWith(scope)&&!r.headers.has('authorization')){
    const stamp=/^city-stamps\/(?:s-)?[A-Z]{2}-([a-f0-9]{20})\.webp$/.exec(r.url.slice(scope.length));
    if(stamp){e.respondWith(visitedStamp(r,stamp[1]));return}
    const hash=venuePhotos.get(r.url.slice(scope.length));
    if(hash){e.respondWith(publicPhoto(r,hash));return}
  }
  const asset=assetPath(new URL(r.url));
  if(asset) { e.respondWith(shellFile(r,asset));return; }
  const x = fixed(r.url);
  if (!x) return;
  e.respondWith((async () => {
    let repair=false;
    try {
      const hit=await (await caches.open(CACHE)).match(x.href,{ignoreVary:true});
      // Retry 3D may be recovering a bad cached transport. A failed
      // replacement must never evict the last verified offline copy.
      if(usable(x.href,hit)){
        const path=x.href.slice(scope.length);
        // A good cached island may still be needed for a WebGL retry offline.
        if(r.cache!=='reload'||!islandAsset(path)||await validModel(path,hit))return hit;
      }
      repair=!!hit;
    } catch {}
    const res=await fetchAsset(r,repair?{cache:'reload'}:undefined);
    if(usable(x.href,res))e.waitUntil(keep(x.href,res.clone()));
    else if(res.status===200){
      res.body?.cancel().catch(()=>{});
      return new Response('',{status:502,headers:{'Cache-Control':'no-store'}});
    }
    return res;
  })());
});

// On a first Japan visit cache the local renderer and original landmarks.
 // Only static filenames from this build are accepted. Never store tiles,
 // coordinates, route responses, search terms or user-specific URLs.
let warming;
async function warmJapan(){
  const shell=await caches.open(SHELL),files=await caches.open(CACHE);
  for(const path of MAP_ENTRY){
    const url=new URL(path,scope).href;
    const cache=path==='street.html' ? shell : fixed(url) && files;
    if(!cache || await stored(cache,url))continue;
    try {
      const res=await fetchAsset(url,{priority:'low'});
      if(usable(url,res) && await pairedPage(path,res))
        await cache.put(url,res);
    } catch {}
  }
}

// The controllerchange notification already sends keep. Fill optional
// artwork serially, reusing the HTTP cache, after the app is usable.
let artwork;
async function warmCover(){
  const c=await caches.open(SHELL);
  for(const path of ENTRY){
    if(required.test(path))continue;
    const url=new URL(path,scope);
    if(!assetPath(url) || await stored(c,url.href))continue;
    try {
      const res=await fetchAsset(url,{priority:'low'});
      if(usable(url.href,res))await c.put(url.href,res);
    } catch {}
  }
}

// a page hands over the fixed files it has just loaded, so they are kept without waiting for the next visit
self.addEventListener('message', e => {
  if(e.data?.warmJapan && e.source?.url?.split('?')[0].split('#')[0]===new URL('map.html',scope).href){
    if(!warming)warming=warmJapan().catch(()=>{}).finally(()=>{warming=null});
    e.waitUntil(warming);
    return;
  }
  const list = e.data && e.data.keep;
  if (!Array.isArray(list)) return;
  if(e.source?.url && assetPath(new URL(e.source.url))==='index.html' && !self.navigator?.connection?.saveData){
    artwork ||= warmCover().catch(()=>{});
    e.waitUntil(artwork);
  }
  e.waitUntil((async () => {
    for (const u of list.slice(0, 120)) {
      try {
        const x = fixed(u);
        // JP explicitly seeds its verified bytes. Never re-fetch a large
        // scene from the controllerchange resource history.
        if (!x || /^boardjp-[a-f0-9]{10}\.bin$/.test(x.href.slice(scope.length)) || await stored(await caches.open(CACHE),x.href)) continue;
        const res = await fetchAsset(x.href);
        if (usable(x.href,res)) await keep(x.href,res);
      } catch (err) { }
    }
  })());
});

// Public, immutable prints only. No passport records, no prefetch. Keep visited
// images for offline use under the same content address, across shell refreshes.
async function visitedStamp(req,digest){
 let cache;
 try{
  cache=await caches.open(CACHE);
  const hit=await cache.match(req.url);
  if(hit&&hit.headers.get('x-print-id')===digest)return hit;
 }catch{}
 const res=await fetch(req);
 if(!cache||res.status!==200||res.type!=='basic'||res.redirected||!/^image\/webp/i.test(res.headers.get('content-type')||'')||/private|no-store/i.test(res.headers.get('cache-control')||'')||Number(res.headers.get('content-length'))>650000)return res;
 try{
  const data=await res.clone().arrayBuffer();
  if(data.byteLength>650000)return res;
  const id=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)).slice(0,10),b=>b.toString(16).padStart(2,'0')).join('');
  if(id!==digest)return Response.error();
  await cache.put(req.url,new Response(data,{headers:{'Content-Type':'image/webp','x-print-id':id}}));
 }catch{}
 return res
}
