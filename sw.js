// Permette di aprire l'app anche senza rete: tiene una copia dei file e delle ultime cose viste.
const APP = 'salotto-app-2', IMG = 'salotto-img-1';
const FILE = ['./', 'index.html', 'stile.css', 'app.js', 'contenuti.js', 'spunti.js', 'quadri.js', 'basi.js', 'denaro.js', 'citazioni.js', 'manifest.webmanifest', 'img/icona-180.png', ...['oggi', 'arte', 'filosofia', 'musica', 'letteratura', 'vivere', 'citazioni'].map(x => `img/${x}.jpg`)];
self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => c.addAll(FILE)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('salotto-') && x !== APP && x !== IMG).map(x => caches.delete(x)))).then(() => self.clients.claim())));
async function metti(nome, req, res, max) {
  if (!res.ok && res.type !== 'opaque') return;
  const c = await caches.open(nome);
  await c.put(req, res);
  if (max) { const k = await c.keys(); for (const x of k.slice(0, Math.max(0, k.length - max))) await c.delete(x); }
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || !u.protocol.startsWith('http')) return;
  const mio = u.origin === location.origin, font = u.host.startsWith('fonts.');
  const tieni = x => { e.waitUntil(metti(mio || font ? APP : IMG, r, x.clone(), mio || font ? 0 : 200).catch(() => {})); return x; };
  if (font || (r.destination === 'image' && !mio)) e.respondWith(caches.match(r).then(h => h || fetch(r).then(tieni)));
  else e.respondWith(fetch(r).then(tieni).catch(() => caches.match(r).then(h => h || Response.error())));
});
