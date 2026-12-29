// Tiene l'app sul telefono per l'uso senza internet e riceve i file da "Condividi"
const CACHE = 'mod-a-glb-1', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('mod-a-glb-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  if (e.request.method === 'POST' && u.pathname.endsWith('/condividi')) {
    e.respondWith((async () => {
      await caches.delete('condivisi');
      try {
        const files = (await e.request.formData()).getAll('file'), c = await caches.open('condivisi');
        for (let i = 0; i < files.length; i++) await c.put('./condiviso-' + i, new Response(files[i], { headers: { 'x-nome': encodeURIComponent(files[i].name) } }));
      } catch { /* la pagina avvisa se non trova niente */ }
      return Response.redirect('./?condiviso=1', 303);
    })());
    return;
  }
  if (e.request.method !== 'GET') return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  // risposta subito dalla copia salvata; se c'è rete la si aggiorna per la volta dopo
  e.respondWith(caches.open(CACHE).then(async c => {
    const old = await c.match(key), net = fetch(key === './' ? './' : e.request).then(r => { if (r.ok) c.put(key, r.clone()); return r; });
    if (!old) return net;
    e.waitUntil(net.catch(() => {}));
    return old;
  }));
});
