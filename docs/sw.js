// Keeps Deepgate playable offline. A new build changes CACHE, so phones pick up the update.
const CACHE = 'deepgate-230807ad79';
const FILES = ["./", "index.html", "manifest.webmanifest", "vendor/fonts.css", "vendor/pixelify-sans-latin-400-normal.woff2", "vendor/pixelify-sans-latin-600-normal.woff2", "vendor/pixelify-sans-latin-ext-400-normal.woff2", "vendor/pixelify-sans-latin-ext-600-normal.woff2", "vendor/three.min.js", "vendor/vt323-latin-400-normal.woff2", "vendor/vt323-latin-ext-400-normal.woff2", "icons/apple-touch-icon.png", "icons/icon192.png", "icons/icon512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  // network first for the page itself (so updates arrive), cache first for everything else
  if (e.request.mode === 'navigate') { e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('index.html', c)); return r; }).catch(() => caches.match('index.html'))); return; }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
