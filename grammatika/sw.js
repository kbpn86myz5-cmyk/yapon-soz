// Avval internet, bo'lmasa saqlangan nusxa. Kesh nomi "yapon-soz" bilan boshlanmasin: So'z daftar uni o'chirib yuboradi
const C = 'yapon-gram-5', FILES = ['./', 'app.js', 'kitob.js', 'furi.js', 'qoliplar.js', '../srs.js', '../furigana.js', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('yapon-gram') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !(e.request.url.startsWith(self.registration.scope) || /\/(srs|furigana)\.js$/.test(e.request.url))) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }))));
});
