// Keeps Wickgate playable offline. A new build changes CACHE, so phones pick up the update.
const CACHE = 'deepgate-d02ccaa1fc';
const FILES = ["./", "index.html", "manifest.webmanifest", "lang/zh-5b5210e1.js", "lang/hi-bb763878.js", "lang/es-c19c4f95.js", "lang/fr-09508971.js", "lang/ar-fd254fbd.js", "lang/bn-2d8b252b.js", "lang/pt-bf497866.js", "lang/ru-7c5f99b9.js", "lang/ur-f2642f39.js", "lang/id-56f4f9d9.js", "lang/de-61e62fc4.js", "lang/ja-54205864.js", "lang/nl-380ea88b.js", "lang/tr-5cee34a3.js", "lang/az-75f8be38.js", "vendor/fonts.css", "vendor/pixelify-sans-latin-400-normal.woff2", "vendor/pixelify-sans-latin-600-normal.woff2", "vendor/pixelify-sans-latin-ext-400-normal.woff2", "vendor/pixelify-sans-latin-ext-600-normal.woff2", "vendor/three.min.js", "vendor/vt323-latin-400-normal.woff2", "vendor/vt323-latin-ext-400-normal.woff2", "icons/apple-touch-icon.png", "icons/icon192.png", "icons/icon512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // network first for the page itself (so updates arrive), cache first for everything else. Only a good answer for the page itself is kept:
  // an error page (404, a server that is down) must never take the place of the stored game; then you get the stored game.
  if (e.request.mode === 'navigate') {
    const home = [new URL('./', self.registration.scope).pathname, new URL('index.html', self.registration.scope).pathname].includes(new URL(e.request.url).pathname);
    const net = fetch(e.request).then(r => {
      if (!home || r.type === 'opaqueredirect') return r;
      if (!r.ok) return caches.match('index.html').then(c => c || r);
      const c = r.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put('index.html', c))); return r;
    }).catch(() => caches.match('index.html'));
    // a bad connection (a train, a tunnel) can take a minute to say nothing: after 4 seconds you get the stored game, and the new one is stored for next time
    const late = new Promise(ok => setTimeout(ok, 4000)).then(() => home && caches.match('index.html')).then(c => c || net);
    e.waitUntil(net); e.respondWith(Promise.race([net, late]));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(q => { if (q.ok) { const c = q.clone(); e.waitUntil(caches.open(CACHE).then(x => x.put(e.request, c))); } return q; })));
});
