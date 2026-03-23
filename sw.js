
self.addEventListener('install', (e) => {
  console.log('FuelSync Service Worker instaliran');
});

self.addEventListener('fetch', (e) => {
  // Omogućuje osnovno funkcioniranje dok si online
  e.respondWith(fetch(e.request));
});