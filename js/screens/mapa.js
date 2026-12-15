import { fetchActos, fetchPenas } from '../data.js';
import { CATEGORIAS_2026_LISTA as CATEGORIAS, categoria2026 as categoria } from '../categorias-2026.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { GOOGLE_MAPS_API_KEY } from '../config.js';

const HUESCA = { lat: 42.1401, lng: -0.4089 };
const CONFIGURADO = GOOGLE_MAPS_API_KEY && !GOOGLE_MAPS_API_KEY.includes('TU-GOOGLE-MAPS-API-KEY');
let googleMapsCargado = null;

function cargarGoogleMaps() {
  if (window.google?.maps) return Promise.resolve(true);
  if (!googleMapsCargado) {
    googleMapsCargado = new Promise((resolve) => {
      window.__mapaSanLorenzoListo = () => resolve(true);
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&callback=__mapaSanLorenzoListo&loading=async`;
      script.onerror = () => resolve(false);
      document.head.appendChild(script);

      // Por si la red no da ni error ni carga (proxy que corta en silencio,
      // o la clave es inválida y Google nunca llama al callback)
      setTimeout(() => resolve(!!window.google?.maps), 8000);
    });
  }
  return googleMapsCargado;
}

export async function render(root) {
  root.innerHTML = `${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Mapa' })}<p class="estado-vacio">Cargando el mapa…</p>`;
  conectarCabecera(root);

  if (!CONFIGURADO) {
    root.innerHTML = `
      ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Mapa' })}
      ${titular('Todo San Lorenzo,', 'en el mapa')}
      <p class="estado-vacio">Falta la clave de Google Maps. Añádela en js/config.js (GOOGLE_MAPS_API_KEY) para activar el mapa.</p>`;
    conectarCabecera(root);
    return;
  }

  const [cargado, actos] = await Promise.all([cargarGoogleMaps(), fetchActos(), fetchPenas()]);

  if (!cargado || !window.google?.maps) {
    root.innerHTML = `
      ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Mapa' })}
      ${titular('Todo San Lorenzo,', 'en el mapa')}
      <p class="estado-vacio">No se ha podido cargar el mapa (sin conexión, red restringida o clave inválida). Vuelve a intentarlo cuando tengas internet.</p>`;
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
  // El SDK de Google Maps necesita que el contenedor exista en el DOM antes de iniciarse
  const mapa = new google.maps.Map(root.querySelector('#mapa-lienzo'), {
    center: HUESCA,
    zoom: 15,
  });
  const infoWindow = new google.maps.InfoWindow();

  const conCoordenadas = actos.filter((a) => a.lat && a.lng);
  conCoordenadas.forEach((a) => {
    const cat = categoria(a.categoria);
    const marcador = new google.maps.Marker({
      position: { lat: a.lat, lng: a.lng },
      map: mapa,
      icon: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 8,
        fillColor: cat.color,
        fillOpacity: 1,
        strokeColor: '#fff',
        strokeWeight: 2,
      },
    });
    marcador.addListener('click', () => {
      infoWindow.setContent(`<strong>${a.title}</strong><br>${a.location || ''}`);
      infoWindow.open(mapa, marcador);
    });
  });

  // Solo las categorías que de verdad tienen algún punto en el mapa ahora
  // mismo — con 25 categorías en total, una leyenda fija las mostraría
  // casi todas vacías.
  const categoriasConPunto = new Set(conCoordenadas.map((a) => a.categoria));
  root.querySelector('#leyenda').innerHTML = CATEGORIAS.filter((c) => categoriasConPunto.has(c.id))
    .map((c) => `<span><span class="punto" style="background:${c.color}"></span>${c.nombre}</span>`)
    .join('');
}
