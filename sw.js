const CACHE_NAME = 'scrumlingo-v1';
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/app.js',
  './js/data.js',
  './js/screens/home.js',
  './js/screens/lesson.js',
  './js/screens/review.js',
  './js/screens/exam.js',
  './js/screens/flashcards.js',
  './js/components/progressBar.js',
  './js/components/hearts.js',
  './js/components/streakCounter.js',
  './js/components/xpBar.js',
  './js/components/toast.js',
  './js/state.js',
  './manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});
