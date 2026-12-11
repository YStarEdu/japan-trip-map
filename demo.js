// Preview build only: answers every Supabase call in the page with sample data, so the app can be opened without a
// server. Nothing leaves the page; changes live until the tab is closed (kept in sessionStorage). Not part of the real site.
(function () {
  var mem = function () { var d = {}; return { getItem: function (k) { return k in d ? d[k] : null; }, setItem: function (k, v) { d[k] = String(v); }, removeItem: function (k) { delete d[k]; }, clear: function () { d = {}; }, key: function (i) { return Object.keys(d)[i] || null; }, get length() { return Object.keys(d).length; } }; };
  ['localStorage', 'sessionStorage'].forEach(function (n) { try { var s = window[n]; s.setItem('__t', '1'); s.removeItem('__t'); } catch (e) { try { Object.defineProperty(window, n, { value: mem(), configurable: true }); } catch (e2) { } } });

  var CFG = window.JTM_CONFIG || {}, SB = CFG.url || 'https://mdyekcudiwutxludehwv.supabase.co';
  var UID = '11111111-2222-4333-8444-555555555555', now = new Date().toISOString();
  var day = function (n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
  var user = { id: UID, aud: 'authenticated', role: 'authenticated', email: 'stella@example.com', email_confirmed_at: now, last_sign_in_at: now,
    app_metadata: { provider: 'email', providers: ['email'] }, user_metadata: { display_name: 'Stella' }, identities: [{ id: 'i1', provider: 'email' }], created_at: now };
  var session = function () { return { access_token: 'demo.eyJzdWIiOiJkZW1vIn0.demo', token_type: 'bearer', expires_in: 86400, expires_at: Math.floor(Date.now() / 1000) + 86400 * 30, refresh_token: 'demo', user: user }; };
  var P = function (n, pr) { return { name: n, avatar: null, preset: pr }; };
  var T1 = '0a1b2c3d-0000-4000-8000-000000000001', T2 = '0a1b2c3d-0000-4000-8000-000000000002', T3 = '0a1b2c3d-0000-4000-8000-000000000003';
  var DB = {
    trips: [
      { id: T1, title: '春天 · 东京京都', subtitle: '看樱花，吃一兰', start_date: day(110), end_date: day(119), cover: { preset: 'sakura' }, map_state: { region: '东京' }, legacy: false, country: 'JP', role: 'owner', created_by: UID,
        created_at: now, updated_at: now, places: 18, members: 3, people: [P('Stella', 'fuji'), P('小雨', 'sakura'), P('Kevin', 'deer')], last_activity: now },
      { id: T2, title: '北海道看雪', subtitle: null, start_date: day(43), end_date: day(49), cover: { preset: 'snow' }, map_state: { region: '北海道' }, legacy: false, country: 'JP', role: 'owner', created_by: UID,
        created_at: now, updated_at: now, places: 7, members: 1, people: [P('Stella', 'fuji')], last_activity: now },
      { id: T3, title: '冲绳海岛五日', subtitle: null, start_date: day(214), end_date: day(218), cover: { preset: 'sea' }, map_state: { region: '京都' }, legacy: false, country: 'JP', role: 'editor', created_by: 'u4',
        created_at: now, updated_at: now, places: 11, members: 4, people: [P('Amy', 'wave'), P('Stella', 'fuji'), P('Leo', 'daruma'), P('Mia', 'onigiri')], last_activity: now },
    ],
    profiles: [{ id: UID, display_name: 'Stella', avatar_url: null, avatar_preset: 'fuji', locale: 'zh-CN', home_city: '多伦多', prefs: {}, last_trip_id: T1 }],
    saved_places: [
      { id: 's1', user_id: UID, place_key: 'a', place: { n: '一兰拉面 涩谷店', cat: 'food', area: '东京', ja: '一蘭 渋谷店' }, note: null, created_at: now },
      { id: 's2', user_id: UID, place_key: 'b', place: { n: '伏见稻荷大社', cat: 'sight', area: '京都' }, note: null, created_at: now },
      { id: 's3', user_id: UID, place_key: 'c', place: { n: 'teamLab Planets', cat: 'play', area: '东京' }, note: null, created_at: now }],
    trip_members: [{ trip_id: T1, user_id: UID, role: 'owner' }, { trip_id: T2, user_id: UID, role: 'owner' }, { trip_id: T3, user_id: UID, role: 'editor' }],
    trip_items: [{ trip_id: T1, kind: 'place', item_id: 'u1', data: { n: '一兰拉面 涩谷店', cat: 'food', area: '东京', lat: 35.6595, lon: 139.7005, addr: '東京都渋谷区神南1-22-7' }, deleted_at: null, updated_at: now }],
    trip_invites: [{ id: 'i1', trip_id: T1, email: 'mia@example.com', role: 'editor', max_uses: 1, uses: 0, expires_at: day(7) + 'T00:00:00Z', revoked_at: null, created_at: now }],
    trip_join_requests: [], trip_photos: [],
  };
  // (what was changed stays while the tab is open, through reloads and between the app and the map: sessionStorage)
  try { var kept = JSON.parse(sessionStorage.getItem('jtm-demo-db') || 'null'); if (kept && kept.v === 1 && kept.db) DB = kept.db; } catch (e) { }
  var keep = function () { try { sessionStorage.setItem('jtm-demo-db', JSON.stringify({ v: 1, db: DB })); } catch (e) { } };
  var people = [{ user_id: UID, role: 'owner', display_name: 'Stella', avatar_url: null, avatar_preset: 'fuji', joined_at: now, is_me: true },
    { user_id: 'u2', role: 'editor', display_name: '小雨', avatar_url: null, avatar_preset: 'sakura', joined_at: now, is_me: false },
    { user_id: 'u3', role: 'viewer', display_name: 'Kevin', avatar_url: null, avatar_preset: 'deer', joined_at: now, is_me: false }];

  // the sample account is signed in the first time the preview opens
  try { if (!localStorage.getItem('jtm-demo')) { localStorage.setItem('jtm-demo', '1'); localStorage.setItem('jtm-auth', JSON.stringify(session())); } } catch (e) { }

  var uid = function () { return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return (Math.random() * 16 | 0).toString(16); }); };
  var json = function (data, status, extra) { var h = new Headers({ 'content-type': 'application/json' }); if (extra) for (var k in extra) h.set(k, extra[k]); return new Response(status === 204 ? null : JSON.stringify(data), { status: status || 200, headers: h }); };
  var match = function (rows, q) { return rows.filter(function (r) { var ok = true; q.forEach(function (v, k) { if (/^(select|order|limit|offset|on_conflict|columns)$/.test(k)) return; var m = /^(eq|in)\.(.*)$/.exec(v); if (!m || !(k in r)) return;
    if (m[1] === 'eq' && String(r[k]) !== m[2]) ok = false; if (m[1] === 'in' && m[2].replace(/[()"]/g, '').split(',').indexOf(String(r[k])) < 0) ok = false; }); return ok; }); };

  function answer(url, init) {
    var u = new URL(url), path = u.pathname, method = (init.method || 'GET').toUpperCase(), q = u.searchParams;
    var hdr = new Headers(init.headers || {}), single = /vnd\.pgrst\.object/.test(hdr.get('accept') || ''), prefer = hdr.get('prefer') || '';
    var body = null; try { body = init.body ? JSON.parse(init.body) : null; } catch (e) { }
    // auth
    if (path.indexOf('/auth/v1/') === 0) {
      var a = path.slice(9);
      if (a === 'token' || a === 'verify') return json(session());
      if (a === 'user') { if (method === 'PUT' && body) { if (body.data) Object.assign(user.user_metadata, body.data); if (body.email) user.new_email = body.email; } return json(user); }
      if (a === 'logout') return json(null, 204);
      if (a === 'signup') return json(Object.assign({}, user, { id: uid(), email: body && body.email, email_confirmed_at: null, identities: [{ id: 'n', provider: 'email' }] }));
      return json({});
    }
    // functions and storage
    if (path.indexOf('/functions/v1/') === 0) return json({ ok: true });
    if (path.indexOf('/storage/v1/') === 0) {
      if (/\/object\/list\//.test(path)) return json([]);
      if (/\/object\/sign\//.test(path)) return json(Array.isArray(body && body.paths) ? body.paths.map(function (p) { return { path: p, signedURL: '', error: null }; }) : { signedURL: '' });
      return json({ Key: path, Id: uid() });
    }
    // database functions
    var rpc = /\/rest\/v1\/rpc\/([a-z_]+)/.exec(path);
    if (rpc) {
      var f = rpc[1];
      if (f === 'my_trips') return json(DB.trips);
      if (f === 'trip_people') return json(people);
      if (f === 'create_invite') return json([{ id: uid(), token: 'demo-' + uid().slice(0, 8) }]);
      if (f === 'claim_legacy_trip') return json([{ status: 'not_found' }]);
      return json(null);
    }
    // tables
    var t = /\/rest\/v1\/([a-z_]+)/.exec(path); if (!t) return json([]);
    var name = t[1], rows = DB[name] || (DB[name] = []), hit = match(rows, q), out = hit;
    if (method === 'POST') {
      var list = [].concat(body || []).map(function (r) {
        var row = Object.assign({ id: uid(), created_at: new Date().toISOString(), updated_at: new Date().toISOString() }, r);
        if (name === 'trips') Object.assign(row, { role: 'owner', created_by: UID, places: 0, members: 1, people: [P('Stella', 'fuji')], last_activity: row.created_at, legacy: false, country: row.country || 'JP' });
        var key = name === 'trip_items' ? ['trip_id', 'kind', 'item_id'] : name === 'saved_places' ? ['user_id', 'place_key'] : null, old = key && rows.find(function (x) { return key.every(function (k) { return x[k] === row[k]; }); });
        if (old) { Object.assign(old, r); return old; } rows.push(row); return row; });
      out = list;
    } else if (method === 'PATCH') { hit.forEach(function (r) { Object.assign(r, body || {}); }); }
    else if (method === 'DELETE') { DB[name] = rows.filter(function (r) { return hit.indexOf(r) < 0; }); }
    if (method === 'POST' || method === 'PATCH' || method === 'DELETE') keep();
    var count = /count=exact/.test(prefer) ? { 'content-range': (out.length ? '0-' + (out.length - 1) : '*') + '/' + out.length } : null;
    if (method === 'HEAD') return new Response(null, { status: 200, headers: Object.assign({ 'content-type': 'application/json' }, count || {}) });
    if ((method === 'PATCH' || method === 'DELETE' || method === 'POST') && !/return=representation/.test(prefer) && !single) return json(null, 204, count);
    if (single) return out.length ? json(out[0], 200, count) : json({ code: 'PGRST116', message: 'no rows' }, 406);
    return json(out, 200, count);
  }

  var real = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : input && input.url;
    if (url && url.indexOf(SB) === 0) {
      init = init || {};
      if (input && typeof input !== 'string' && !init.method) init = { method: input.method, headers: input.headers, body: init.body };
      return new Promise(function (res) { setTimeout(function () { res(answer(url, init)); }, 120); });
    }
    return real(input, init);
  };
  // the 3D map is not part of the preview: say so instead of opening an empty page
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="map.html"]'); if (!a) return;
    e.preventDefault(); var t = document.getElementById('toast'); if (!t) return;
    t.textContent = '预览版不含 3D 地图，部署后即可打开'; t.className = 'toast show'; clearTimeout(window.__demoT); window.__demoT = setTimeout(function () { t.className = 'toast'; }, 3200);
  }, true);
  // no live channel in the preview: the realtime socket is quietly refused
  var WS = window.WebSocket;
  window.WebSocket = function (u, p) {
    if (String(u).indexOf(SB.replace('https', 'wss')) !== 0) return new WS(u, p);
    var fake = { readyState: 3, url: String(u), protocol: '', binaryType: 'blob', send: function () { }, close: function () { }, addEventListener: function () { }, removeEventListener: function () { } };
    setTimeout(function () { try { fake.onerror && fake.onerror(new Event('error')); fake.onclose && fake.onclose({ code: 1006, reason: 'preview', wasClean: false }); } catch (e) { } }, 60);
    return fake;
  };
  window.WebSocket.prototype = WS.prototype; ['CONNECTING', 'OPEN', 'CLOSING', 'CLOSED'].forEach(function (k) { window.WebSocket[k] = WS[k]; });
})();
