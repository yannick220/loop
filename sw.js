const CACHE = 'loops-v105-network-first';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('loops-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function remember(cache, request, response) {
  if (response.ok || response.type === 'opaque') {
    try { await cache.put(request, response.clone()); } catch (_) {}
  }
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    // Online launches and refreshes always check for the latest published HTML.
    // The local app shell remains available when the device is offline.
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request, { cache: 'no-cache' });
        if (response.ok) return await remember(cache, request, response);
        if (response.status < 500) return response;
      } catch (_) {}
      return (await cache.match(request)) ||
             (await cache.match('./index.html')) ||
             Response.error();
    }

    // Versioned cache for images, stylesheets and font files.
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      return await remember(cache, request, await fetch(request));
    } catch (_) {
      return Response.error();
    }
  })());
});
