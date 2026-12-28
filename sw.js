// Makes Build Type Burn installable and lets solo games open with no signal.
// The app itself: network first (so updates show up right away), saved copy when offline.
// Fonts and the Firebase library: saved the first time they load, then used from the saved copy.
const CACHE = 'build-type-burn-v1';
const LIBS = 'build-type-burn-libs';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  // only this app's old copies: the other apps on this address keep theirs
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('build-type-burn') && k !== CACHE && k !== LIBS).map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com' || (url.hostname === 'www.gstatic.com' && url.pathname.startsWith('/firebasejs/'))) {
    e.respondWith(caches.open(LIBS).then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok || res.type === 'opaque') c.put(e.request, res.clone()); return res;
    }))));
    return;
  }
  if (url.origin !== location.origin) return; // the co-op database goes straight to Google
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.origin + url.pathname, copy)); return res; // one copy per file, whatever follows the ?
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
