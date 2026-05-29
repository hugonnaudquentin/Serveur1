// =============================================
//  LIVESHOP — Service Worker (PWA)
// =============================================

const CACHE_NAME = 'liveshop-v3';

const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/pages/catalogue.html',
  '/pages/live.html',
  '/pages/mescommandes.html',
  '/pages/compte.html',
  '/pages/connexion.html',
  '/pages/inscription.html',
  '/pages/panier.html',
  '/css/reset.css',
  '/css/style.css',
  '/css/live.css',
  '/css/compte.css',
  '/css/mescommandes.css',
  '/js/i18n.js',
  '/js/data.js',
  '/js/api.js',
  '/js/live.js',
  '/js/compte.js',
  '/js/mescommandes.js',
  '/js/main.js',
  '/js/panier.js',
  '/js/catalogue.js',
  '/js/inscription.js',
  'https://fonts.googleapis.com/css2?family=Syne:wght@400;500;700&family=DM+Sans:wght@300;400;500&display=swap'
];

// Installation — mise en cache des assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

// Activation — suppression des anciens caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Fetch — cache en priorité, réseau en fallback
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request).catch(() => {
        // Hors ligne : retourne index.html pour les navigations
        if (event.request.mode === 'navigate') {
          return caches.match('/index.html');
        }
      });
    })
  );
});
