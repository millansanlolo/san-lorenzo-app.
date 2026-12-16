import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { GOOGLE_MAPS_API_KEY } from '../config.js';
import { SITIOS_INTERES_2026 } from '../sitios-interes-2026.js';
import { escapar } from '../util.js';
import { icon } from '../icons.js';

const HUESCA = { lat: 42.1401, lng: -0.4089 };
const CONFIGURADO = GOOGLE_MAPS_API_KEY && !GOOGLE_MAPS_API_KEY.includes('TU-GOOGLE-MAPS-API-KEY');
let googleMapsCargado = null;

function contenidoInfo(sitio) {
  const ruta = `https://www.google.com/maps/dir/?api=1&destination=${sitio.lat},${sitio.lng}`;
  return `
    <div style="font-family:var(--font-text);min-width:188px;padding:2px 2px 4px">
      <div style="font-weight:700;font-size:1rem;color:var(--carbon);line-height:1.25;margin-bottom:10px">${escapar(sitio.nombre)}</div>
      <a href="${ruta}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:6px;background:var(--verde-laurentino);color:#fff;padding:8px 16px;border-radius:var(--r-pill);text-decoration:none;font-weight:700;font-size:0.82rem">
        ${icon('flecha', { size: 16 })}Cómo llegar
      </a>
    </div>`;
}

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

  const cargado = await cargarGoogleMaps();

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
    <div id="mapa-lienzo"></div>`;
  conectarCabecera(root);
  // El SDK de Google Maps necesita que el contenedor exista en el DOM antes de iniciarse.
  const mapa = new google.maps.Map(root.querySelector('#mapa-lienzo'), {
    center: HUESCA,
    zoom: 15,
    // Quita los iconos y nombres de sitios que pone Google por defecto
    // (bares, tiendas, museos...) para que no se solapen con los nuestros.
    styles: [{ featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] }],
  });

  const infoWindow = new google.maps.InfoWindow();
  SITIOS_INTERES_2026.forEach((sitio) => {
    const marcador = new google.maps.Marker({
      position: { lat: sitio.lat, lng: sitio.lng },
      map: mapa,
      title: sitio.nombre,
      icon: {
        url: sitio.icono,
        scaledSize: new google.maps.Size(72, 72),
        anchor: new google.maps.Point(36, 72),
      },
    });
    marcador.addListener('click', () => {
      infoWindow.setContent(contenidoInfo(sitio));
      infoWindow.open(mapa, marcador);
    });
  });

  // shortcut: los actos del programa ya traen lat/lng (ver js/lugares-2026.js)
  // para cuando se quieran pintar también en este mapa, aparte de estos sitios.
}
