// Cache mínimo para que la app abra sin conexión una vez visitada.
// No cachea llamadas a Supabase ni a los tiles del mapa — solo el
// esqueleto de la propia app.
const CACHE = 'san-lorenzo-v12';
const ARCHIVOS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/app.js',
  './js/aviso-file-protocol.js',
  './js/registrar-service-worker.js',
  './js/util.js',
  './js/config.js',
  './js/data.js',
  './js/data-2026.js',
  './js/fuente-2026.js',
  './js/actos-2026.js',
  './js/sample-data.js',
  './js/supabase-client.js',
  './js/icons.js',
  './js/skeleton.js',
  './js/arte.js',
  './js/encabezados.js',
  './js/categorias.js',
  './js/categorias-2026.js',
  './js/screens/hoy.js',
  './js/screens/semana.js',
  './js/screens/mapa.js',
  './js/screens/mi-san-lorenzo.js',
  './js/screens/guia.js',
  './js/screens/mas.js',
  './js/screens/buscar.js',
  './js/screens/penas.js',
  './js/screens/practica.js',
  './js/screens/ajustes.js',
  './js/screens/archivo-2026.js',
  './js/screens/borrador-2027.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/archivo-2026-cabecera.jpg',
  './images/tradicion-danzantes.jpg',
  './images/gastronomia-chilindron.jpg',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return; // deja pasar Supabase, CDNs, tiles del mapa
  event.respondWith(
    caches.match(event.request).then((cacheada) => cacheada || fetch(event.request))
  );
});
