// Cache mínimo para que la app abra sin conexión una vez visitada.
// No cachea llamadas a Supabase ni a los tiles del mapa — solo el
// esqueleto de la propia app.
const CACHE = 'san-lorenzo-v26';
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
  './js/lugares-2026.js',
  './js/sitios-interes-2026.js',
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
  './js/screens/bienvenida.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/archivo-2026-cabecera.jpg',
  './images/tradicion-danzantes.jpg',
  './images/gastronomia-chilindron.jpg',
  './images/mapa/basilica-de-san-lorenzo.png',
  './images/mapa/hospital-san-jorge.png',
  './images/mapa/palacio-de-congresos.png',
  './images/mapa/plaza-luis-lopez-allue.png',
  './images/mapa/plaza-de-toros.png',
  './images/mapa/plaza-de-navarra.png',
  './images/mapa/estacion-intermodal.png',
  './images/mapa/catedral-de-huesca.png',
  './images/mapa/plaza-de-fueros.png',
  './images/mapa/plaza-ntra-de-salas.png',
  './images/mapa/policia-nacional.png',
  './images/mapa/policia-local.png',
  './images/mapa/parque-miguel-servet.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ARCHIVOS)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      // Toma el control de las pestañas ya abiertas sin que haga falta
      // recargar dos veces para que se note una actualización.
      .then(() => self.clients.claim())
  );
});

// Red primero, caché como respaldo si no hay conexión: así, en cuanto haya
// internet, siempre se sirve la versión más reciente (antes, al ir primero
// a caché, una actualización se quedaba "atascada" hasta que esa URL
// concreta se borraba de la caché vieja). Solo cuando falla la red (sin
// conexión) se usa lo que hubiera guardado de una visita anterior.
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.origin !== location.origin) return; // deja pasar Supabase, CDNs, tiles del mapa
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((respuesta) => {
        const copia = respuesta.clone();
        caches.open(CACHE).then((cache) => cache.put(event.request, copia));
        return respuesta;
      })
      .catch(() => caches.match(event.request))
  );
});
