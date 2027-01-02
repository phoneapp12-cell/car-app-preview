/* Info Book – service worker. To ship an update: change VERSION. */
const CACHE = 'my-feed-';
const VERSION = '1.9.321';
const SHELL = ['./', 'index.html', 'today.css?v=' + VERSION, 'today.js?v=' + VERSION, 'shorts.css?v=' + VERSION, 'shorts.js?v=' + VERSION, 'cal-book.css?v=' + VERSION, 'reader.css?v=' + VERSION, 'reader.js?v=' + VERSION, 'fonts/Fraunces.ttf?v=' + VERSION, 'fonts/Fraunces-Italic.ttf?v=' + VERSION, 'fonts/IBMPlexSans.ttf?v=' + VERSION, 'portal.js?v=' + VERSION, 'app.js?v=' + VERSION, 'family.js?v=' + VERSION, 'extras.js?v=' + VERSION, 'jokes.js?v=' + VERSION, 'learn.js?v=' + VERSION, 'common-en.js?v=' + VERSION, 'explain.js?v=' + VERSION, 'effects.js?v=' + VERSION, 'stories.js?v=' + VERSION, 'weekly.js?v=' + VERSION, 'play.js?v=' + VERSION, 'nz.js?v=' + VERSION, 'whg.js?v=' + VERSION, 'whg-local.json?v=' + VERSION, 'read.js?v=' + VERSION, 'sights.js?v=' + VERSION, 'art3d.js?v=' + VERSION, 'cal.js?v=' + VERSION, 'todos.js?v=' + VERSION, 'todos.css?v=' + VERSION, 'notif.js?v=' + VERSION, 'back.js?v=' + VERSION, 'manifest.webmanifest', 'icons/icon-192-lb.png?v=' + VERSION, 'icons/icon-512-lb.png?v=' + VERSION, 'icons/splash-192-lb.png?v=' + VERSION, 'icons/splash-512-lb.png?v=' + VERSION, 'icons/logo-lb.svg?v=' + VERSION, 'icons/favicon-32-lb.png?v=' + VERSION, 'icons/apple-touch-icon-lb.png?v=' + VERSION, 'icons/maskable-192-lb.png?v=' + VERSION, 'icons/maskable-512-lb.png?v=' + VERSION, 'img/xmas.webp', 'img/newyear.webp', 'img/play/banner-match.svg', 'img/play/banner-sitcom.svg', 'img/play/zoomquilt.svg', 'img/play/falling.svg', 'img/play/zq2.svg', 'img/play/arkadia.svg', 'img/play/flowers.svg', 'img/play/hydromeda.svg', 'img/play/organic.svg', 'img/play/worldzoom.svg', 'img/play/patatap.svg', 'img/play/silk.svg', 'img/play/neon.svg', 'img/play/sand.svg', 'img/play/windowswap.svg', 'img/play/earth.svg', 'img/play/tetris.svg', 'tetris', 'tetris.js?v=' + VERSION, 'scrabble', 'scrabble.js?v=' + VERSION, 'scores.js?v=' + VERSION, 'sugar-rush', 'sugar-rush.js?v=' + VERSION, 'sugar-rush-map.js?v=' + VERSION, 'groups', 'groups.js?v=' + VERSION, 'fonts/Pacifico-Regular.ttf?v=' + VERSION, 'img/play/kiwi.svg', 'img/play/tui.svg', 'img/play/pukeko.svg', 'img/play/korora.svg', 'img/play/kea.svg', 'img/play/fantail.svg', 'img/play/ruru.svg', 'img/play/dog.svg', 'img/sugar-rush/landmarks/lake.webp', 'img/sugar-rush/landmarks/mountains.webp', 'img/sugar-rush/landmarks/volcano.webp', 'sugar-rush-intro-assets.js?v=' + VERSION, 'ib-preview.js?v=' + VERSION, 'akl-concerts.json?v=' + VERSION, 'top40-local.json?v=' + VERSION, 'braynix-local.json?v=' + VERSION, 'religion-local.json?v=' + VERSION, 'on-demand.js?v=' + VERSION, 'on-demand.json?v=' + VERSION, 'img/infobook-intro-9f25b444.mp4', 'img/infobook-intro-9f25b444.webm', 'img/infobook-intro-9f25b444-poster.jpg'];

/* 1.9.275 take over on install so a stuck phone gets the new Sugar Rush without waiting */
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE + VERSION);
    // cache: 'reload' skips the browser HTTP cache, so this version cannot store an old portal.js
    await Promise.allSettled(SHELL.map(u => c.add(new Request(u, { cache: 'reload' }))));
  })());
});
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(CACHE) && n !== CACHE + VERSION).map(n => caches.delete(n))))); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || /\.mp3$/i.test(u.pathname) || /\.m4a$/i.test(u.pathname)) return; // music streams with range requests, so leave it to the browser // feed data and pictures go straight to the network
  // 1.9.166 Always fetch game scripts as this VERSION so a cached
  // tetris.html that still says src="tetris.js" cannot keep playing from an old tetris.js.
  const gameJs = /\/(tetris|sugar-rush|scrabble|scores|groups)\.js$/i.test(u.pathname);
  const gamePage = /\/(tetris|sugar-rush|scrabble|groups)(\.html)?$/i.test(u.pathname);
  const url = gameJs ? (u.pathname + '?v=' + VERSION) : e.request.url;
  const versioned = (new URL(url, location.origin)).searchParams.get('v') === VERSION;
  const put = (reqUrl, r, alsoPath) => {
    if (!r || !r.ok) return r;
    const copy = r.clone();
    caches.open(CACHE + VERSION).then(c => { c.put(reqUrl, copy); if (alsoPath) c.put(u.pathname, r.clone()); });
    return r;
  };
  const net = u2 => fetch(u2, { cache: 'no-store', credentials: 'same-origin', redirect: 'follow' });
  // Game pages (pretty URLs) stay network-first so a pretty URL never serves a stale HTML shell.
  if (gamePage) {
    e.respondWith(net(e.request).catch(() => fetch(e.request, { cache: 'no-store' })));
    return;
  }
  // Versioned shell files (?v=VERSION) are cache-first, then revalidated in the background.
  // The query already busts the cache when VERSION changes.
  if (versioned) {
    e.respondWith((async () => {
      const cached = await caches.match(url) || await caches.match(e.request);
      const revalidate = net(url).then(r => put(url, r, gameJs)).catch(() => null);
      if (cached) { e.waitUntil(revalidate); return cached; }
      return (await revalidate) || caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'));
    })());
    return;
  }
  // Navigations and other same-origin GETs: network-first, cache as a fallback.
  const bust = e.request.mode === 'navigate';
  const req = bust ? net(e.request.url) : fetch(e.request);
  e.respondWith(req.then(r => put(url, r)).catch(() => caches.match(url).then(r => r || caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(r => r || caches.match('index.html')))));
});

/* 1.9.0 family notifications: the push has no content; ask the family service what's new (with this person's own token,
   saved here by the page when they turned notifications on) and show it. Always shows something, as browsers require. */
function nzQuiet(ms) {
  const h = Number(new Intl.DateTimeFormat('en-NZ', { timeZone: 'Pacific/Auckland', hourCycle: 'h23', hour: '2-digit' }).format(new Date(ms)));
  return h >= 21 || h < 8;
}
self.addEventListener('periodicsync', e => {
  if (e.tag !== 'ib-comeback') return;
  e.waitUntil((async () => {
    const cache = await caches.open('ib-comeback');
    const saved = await cache.match('/feed/__comeback');
    if (!saved) return;
    const s = await saved.json();
    const now = Date.now();
    if (!s.lastOpen || now - s.lastOpen < 2 * 86400000 || (s.lastNote && now - s.lastNote < 2 * 86400000) || nzQuiet(now)) return;
    await self.registration.showNotification('Info Book', { body: 'It has been a couple of days. Come back when you have a minute.', tag: 'comeback', icon: 'icons/icon-192-lb.png?v=' + VERSION });
    s.lastNote = now;
    await cache.put('/feed/__comeback', new Response(JSON.stringify(s)));
  })());
});
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let data = null;
    try { data = e.data && e.data.json(); } catch (err) {}
    if (data && data.type === 'comeback') {
      await self.registration.showNotification(data.title || 'Info Book', { body: data.body || 'Come back when you have a minute.', tag: 'comeback', icon: 'icons/icon-192-lb.png?v=' + VERSION });
      return;
    }
    let notes = [];
    try { const a = await (await caches.open('ib-auth')).match('/feed/__ib_auth'); if (a) { const { tok, api } = await a.json(); const r = await fetch(api + '/push/inbox', { headers: { Authorization: 'Bearer ' + tok } }); if (r.ok) notes = (await r.json()).notes || []; } } catch (err) { }
    const title = notes.length > 1 ? `Info Book · ${notes.length} new` : 'Info Book';
    const body = notes.length ? notes.slice(0, 4).map(n => n.text).join('\n') : 'Something new from the family';
    await self.registration.showNotification(title, { body, icon: 'icons/icon-192-lb.png?v=' + VERSION, badge: 'icons/icon-192-lb.png?v=' + VERSION, tag: 'family', renotify: true, data: { card: (notes[0] || {}).card || '' } });
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => { const all = await clients.matchAll({ type: 'window', includeUncontrolled: true }); for (const c of all) if (c.url.includes('/feed/')) { await c.focus(); return; } await clients.openWindow('./'); })());
});
