// Avval internet (yangilanish uchun), bo'lmasa saqlangan nusxa
const C = 'yapon-soz-11', DICT = 'yapon-soz-dict-1'; // dict.txt o'zgarsa, DICT raqamini shu yerda va index.html da oshiring
const FILES = ['./', 'words.js', 'srs.js', 'tahlil.js', 'izoh.js', 'kitob.js', 'furi.js', 'furigana.js', 'uz.txt', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('yapon-soz') && k !== C && k !== DICT).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  // dict.txt katta va o'zgarmaydi: uni index.html saqlaydi, saqlangan nusxa birinchi
  const big = e.request.url.endsWith('/dict.txt'), saved = big ? caches.match(e.request) : Promise.resolve();
  e.respondWith(saved.then(hit => hit || fetch(e.request).then(r => {
    if (r.ok && !big) { const copy = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }))));
});
