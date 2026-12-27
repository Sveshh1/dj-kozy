const CACHE_NAME = 'dj-goats-v1';
const CORE_FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./songs.json",
  "./assets/audio/track-01-minus.mp3",
  "./assets/audio/track-01-original.mp3",
  "./assets/audio/track-02-minus.mp3",
  "./assets/audio/track-02-original.mp3",
  "./assets/audio/track-03-minus.mp3",
  "./assets/audio/track-03-original.mp3",
  "./assets/audio/track-04-minus.mp3",
  "./assets/audio/track-04-original.mp3",
  "./assets/audio/track-05-minus.mp3",
  "./assets/audio/track-05-original.mp3",
  "./assets/audio/track-06-minus.mp3",
  "./assets/audio/track-06-original.mp3",
  "./assets/audio/track-07-minus.mp3",
  "./assets/audio/track-07-original.mp3",
  "./assets/audio/track-08-minus.mp3",
  "./assets/audio/track-08-original.mp3",
  "./assets/audio/track-09-minus.mp3",
  "./assets/audio/track-09-original.mp3",
  "./assets/audio/track-10-minus.mp3",
  "./assets/audio/track-10-original.mp3",
  "./assets/goats/goat-01.webp",
  "./assets/goats/goat-02.webp",
  "./assets/goats/goat-03.webp",
  "./assets/goats/goat-04.webp",
  "./assets/goats/goat-05.webp",
  "./assets/goats/goat-06.webp",
  "./assets/goats/goat-07.webp",
  "./assets/goats/goat-08.webp",
  "./assets/goats/goat-09.webp",
  "./assets/goats/goat-10.webp"
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(CORE_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith(caches.match(event.request).then(cached => {
    if (cached) return cached;
    return fetch(event.request).then(response => {
      if (response && response.ok && new URL(event.request.url).origin === self.location.origin) {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
      }
      return response;
    });
  }));
});
