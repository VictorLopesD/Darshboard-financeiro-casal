const CACHE_NAME = 'financas-casal-v22';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './app.js?v=22',
  './styles.css?v=22',
  './manifest.json',
  './icons/icon.svg',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

// Install Event: busca sempre versão nova da rede (sem reutilizar cache HTTP antigo)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[ServiceWorker] Pré-carregando arquivos estáticos v17');
      return Promise.all(
        ASSETS_TO_CACHE.map((url) =>
          fetch(new Request(url, { cache: 'reload' }))
            .then((res) => (res && res.ok ? cache.put(url, res) : null))
            .catch(() => null)
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Activate Event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(
        keyList.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[ServiceWorker] Removendo cache antigo:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event: Network-first com revalidação para HTML/JS/CSS, fallback offline para cache
self.addEventListener('fetch', (event) => {
  // Let Firebase and Google Gemini API requests bypass SW cache
  const url = event.request.url;
  if (
    url.includes('firestore.googleapis.com') ||
    url.includes('firebaseio.com') ||
    url.includes('identitytoolkit') ||
    url.includes('generativelanguage.googleapis.com')
  ) {
    return;
  }

  const isSameOrigin = url.startsWith(self.location.origin);
  const fetchRequest = isSameOrigin && event.request.method === 'GET'
    ? new Request(event.request, { cache: 'no-cache' })
    : event.request;

  event.respondWith(
    fetch(fetchRequest)
      .then((networkResponse) => {
        if (networkResponse && networkResponse.status === 200 && event.request.method === 'GET') {
          if (
            isSameOrigin ||
            url.includes('cdn') ||
            url.includes('fonts.googleapis') ||
            url.includes('cdnjs') ||
            url.includes('fontawesome')
          ) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseToCache);
            });
          }
        }
        return networkResponse;
      })
      .catch(() => {
        // Fallback to cache if network fails
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html');
          }
        });
      })
  );
});
