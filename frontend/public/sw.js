const CACHE_NAME = 'find-odd-app-v1'
const PRELOAD_URLS = ['/', '/index.html']

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        await cache.addAll(PRELOAD_URLS)
        const indexResponse = await fetch('/index.html')
        const indexHtml = await indexResponse.text()
        const assetPaths = Array.from(indexHtml.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g), (match) => match[1])
        await cache.addAll(assetPaths)
      })
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((name) => name !== CACHE_NAME).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return

  event.respondWith(
    caches.match(request).then((cached) => cached || fetch(request).then((response) => {
      if (response.ok && response.type === 'basic') {
        event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(request, response.clone())))
      }
      return response
    })),
  )
})
