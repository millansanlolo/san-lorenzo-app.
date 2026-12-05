import { fetchActos, fetchPenas } from '../data.js';

const HUESCA = [42.1401, -0.4089];
let leafletCargado = false;

function cargarLeaflet() {
  if (window.L) return Promise.resolve(true);
  if (!leafletCargado) {
    leafletCargado = new Promise((resolve) => {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(css);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);

      // Por si la red no da ni error ni carga (proxy que corta en silencio)
      setTimeout(() => resolve(!!window.L), 8000);
    });
  }
  return leafletCargado;
}

export async function render(root) {
  root.innerHTML = `<p class="estado-vacio">Cargando el mapa…</p>`;
  const [cargado, actos, penas] = await Promise.all([cargarLeaflet(), fetchActos(), fetchPenas()]);

  if (!cargado || !window.L) {
    root.innerHTML = `
      <div class="titulo-pantalla">Mapa</div>
      <p class="estado-vacio">No se ha podido cargar el mapa (sin conexión o red restringida). Vuelve a intentarlo cuando tengas internet.</p>`;
    return;
  }

  root.innerHTML = `
    <div class="titulo-pantalla">Mapa</div>
    <p class="subtitulo-pantalla">Actos y servicios geolocalizados</p>
    <div id="mapa-lienzo"></div>`;
  // Leaflet necesita que el contenedor exista en el DOM antes de iniciarse
  const mapa = L.map('mapa-lienzo').setView(HUESCA, 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; colaboradores de OpenStreetMap',
  }).addTo(mapa);

  actos
    .filter((a) => a.lat && a.lng)
    .forEach((a) => {
      L.marker([a.lat, a.lng]).addTo(mapa).bindPopup(`<strong>${a.title}</strong><br>${a.location || ''}`);
    });

  // Las peñas todavía no tienen lat/lng en el esquema — se añadirá cuando
  // haga falta (ver pendientes del documento de proyecto).
  if (!actos.some((a) => a.lat && a.lng)) {
    const aviso = document.createElement('div');
    aviso.className = 'aviso';
    aviso.style.marginTop = '10px';
    aviso.textContent = 'Todavía no hay puntos con coordenadas cargados — el mapa se rellenará cuando los actos tengan lat/lng confirmados.';
    root.appendChild(aviso);
  }
}
