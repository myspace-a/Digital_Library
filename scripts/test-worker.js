// Generated for the root of a Cloudflare Pages Test or preview origin.
const testHost = /^(?:[a-z0-9-]+\.)?digital-library-d19\.pages\.dev$/;
if (!testHost.test(location.hostname) && !['localhost', '127.0.0.1'].includes(location.hostname)) {
  throw Error('Test worker outside authorised host');
}
const paths = __ASSETS__;
const prefix = 'dl-test-shell-';
const current = prefix + '__VERSION__';
const spreadsheet = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';

self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(current);
  await cache.addAll(paths.map(path => new Request(path, {cache:'reload'})));
  await self.skipWaiting();
})()));

self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith(prefix) && name !== current) await caches.delete(name);
    if (/^biblioteca-(runtime-)?v\d+$/.test(name)) {
      const legacy = await caches.open(name);
      for (const request of await legacy.keys()) {
        // Retire old Test shell and documentation without touching user storage.
        if (new URL(request.url).origin === location.origin) await legacy.delete(request);
      }
    }
  }
  await self.clients.claim();
})()));

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== location.origin) {
    if (request.url === spreadsheet) event.respondWith((async () => {
      const cache = await caches.open(current);
      const saved = await cache.match(request);
      if (saved) return saved;
      const response = await fetch(request);
      if (response.ok || response.type === 'opaque') await cache.put(request,response.clone());
      return response;
    })());
    return;
  }
  // Let reviewers inspect the deployed worker without caching its script.
  if (url.pathname === '/service-worker.js') return;
  if (!paths.includes(url.pathname)) {
    event.respondWith(Promise.resolve(new Response('Not found', {status:404})));
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(current);
    if (request.mode === 'navigate') {
      try { return await fetch(request); } catch { /* Offline shell below. */ }
    }
    return await cache.match(url.pathname) || fetch(request);
  })());
});
