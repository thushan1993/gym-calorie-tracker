// Keeps the app working when the signal is weak. Pages are fetched fresh when online.
var C = 'gym-v1';
var SHELL = ['./', './index.html', './config.js', './manifest.webmanifest', './icon-180.png', './icon-192.png',
  'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (/googleapis\.com|accounts\.google\.com/.test(u.hostname)) return;
  var same = u.origin === self.location.origin;
  if (same) {
    // network first, cache as fallback
    e.respondWith(fetch(e.request).then(function (r) {
      var copy = r.clone(); caches.open(C).then(function (c) { c.put(e.request, copy); }); return r;
    }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./index.html'); }); }));
  } else {
    // fonts and Excel library: cache first
    e.respondWith(caches.match(e.request).then(function (r) {
      return r || fetch(e.request).then(function (res) {
        var copy = res.clone(); caches.open(C).then(function (c) { c.put(e.request, copy); }); return res;
      });
    }));
  }
});
