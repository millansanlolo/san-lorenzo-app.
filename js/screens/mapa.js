import { fetchActos, fetchPenas } from '../data.js';
import { CATEGORIAS_2026_LISTA as CATEGORIAS, categoria2026 as categoria } from '../categorias-2026.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';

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
  root.innerHTML = `${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Mapa' })}<p class="estado-vacio">Cargando el mapa…</p>`;
  conectarCabecera(root);
  const [cargado, actos, penas] = await Promise.all([cargarLeaflet(), fetchActos(), fetchPenas()]);

  if (!cargado || !window.L) {
    root.innerHTML = `
      ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Mapa' })}
      ${titular('Todo San Lorenzo,', 'en el mapa')}
      <p class="estado-vacio">No se ha podido cargar el mapa (sin conexión o red restringida). Vuelve a intentarlo cuando tengas internet.</p>`;
    conectarCabecera(root);
    return;
  }

  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Mapa' })}
    ${titular('Todo San Lorenzo,', 'en el mapa')}
    <p class="subtitulo-pantalla">Actos y servicios geolocalizados</p>
    <div id="mapa-lienzo"></div>
    <div class="leyenda-mapa" id="leyenda"></div>`;
  conectarCabecera(root);
  // Leaflet necesita que el contenedor exista en el DOM antes de iniciarse
  const mapa = L.map('mapa-lienzo').setView(HUESCA, 15);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; colaboradores de OpenStreetMap',
  }).addTo(mapa);

  const conCoordenadas = actos.filter((a) => a.lat && a.lng);
  conCoordenadas.forEach((a) => {
    const cat = categoria(a.categoria);
    const icono = L.divIcon({
      className: '',
      html: `<span style="display:block;width:16px;height:16px;border-radius:50%;background:${cat.color};border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35)"></span>`,
      iconSize: [16, 16],
    });
    L.marker([a.lat, a.lng], { icon: icono }).addTo(mapa).bindPopup(`<strong>${a.title}</strong><br>${a.location || ''}`);
  });

  // Solo las categorías que de verdad tienen algún punto en el mapa ahora
  // mismo — con 25 categorías en total, una leyenda fija las mostraría
  // casi todas vacías.
  const categoriasConPunto = new Set(conCoordenadas.map((a) => a.categoria));
  root.querySelector('#leyenda').innerHTML = CATEGORIAS.filter((c) => categoriasConPunto.has(c.id))
    .map((c) => `<span><span class="punto" style="background:${c.color}"></span>${c.nombre}</span>`)
    .join('');
}
