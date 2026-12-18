import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { GOOGLE_MAPS_API_KEY } from '../config.js';
import { SITIOS_INTERES_2026 } from '../sitios-interes-2026.js';
import { escapar } from '../util.js';
import { icon } from '../icons.js';

const HUESCA = { lat: 42.1401, lng: -0.4089 };
const CONFIGURADO = GOOGLE_MAPS_API_KEY && !GOOGLE_MAPS_API_KEY.includes('TU-GOOGLE-MAPS-API-KEY');
let googleMapsCargado = null;

// Tamaño de los iconos según el zoom: con un tamaño fijo, cuanto más se
// acerca el usuario más pequeño se ve el icono en comparación con las
// calles. Lo vamos agrandando un poco en cada nivel de zoom (y
// empequeñeciendo si se aleja), con un mínimo y un máximo para que no
// desaparezca ni se solape con los de al lado.
const ZOOM_BASE = 15;
const TAMANO_BASE = 72;
const TAMANO_MIN = 44;
const TAMANO_MAX = 112;

function tamanoIcono(zoom) {
  const factor = 1.22 ** (zoom - ZOOM_BASE);
  return Math.round(Math.max(TAMANO_MIN, Math.min(TAMANO_MAX, TAMANO_BASE * factor)));
}

// Fábrica de la tarjeta propia del mapa (sin el marco de Google, que
// siempre dejaba un borde blanco de más): un overlay normal y corriente
// posicionado a mano sobre el punto del sitio. "google.maps.OverlayView"
// solo existe una vez cargado el SDK, así que la clase se construye bajo
// demanda (no al cargar este archivo, que es antes de tener el SDK) y se
// guarda en caché para no rehacerla cada vez que se abre el mapa.
let ClaseTarjetaSitio = null;
function obtenerClaseTarjetaSitio() {
  if (ClaseTarjetaSitio) return ClaseTarjetaSitio;

  ClaseTarjetaSitio = class extends google.maps.OverlayView {
    constructor(sitio, mapa, alCerrar) {
      super();
      this.sitio = sitio;
      this.alCerrar = alCerrar;
      this.div = null;
      this.setMap(mapa);
    }

    onAdd() {
      const ruta = `https://www.google.com/maps/dir/?api=1&destination=${this.sitio.lat},${this.sitio.lng}`;
      const div = document.createElement('div');
      div.className = 'tarjeta-sitio';
      div.innerHTML = `
        <button type="button" class="tarjeta-sitio-cerrar" aria-label="Cerrar">${icon('equis', { size: 14 })}</button>
        <h3>${escapar(this.sitio.nombre)}</h3>
        <a href="${ruta}" target="_blank" rel="noopener" class="boton-como-llegar">
          ${icon('flecha', { size: 16 })}Cómo llegar
        </a>`;
      div.querySelector('.tarjeta-sitio-cerrar').addEventListener('click', () => this.alCerrar());
      this.getPanes().floatPane.appendChild(div);
      this.div = div;
    }

    draw() {
      const proyeccion = this.getProjection();
      const punto = this.div && proyeccion?.fromLatLngToDivPixel(new google.maps.LatLng(this.sitio.lat, this.sitio.lng));
      if (punto) {
        this.div.style.left = `${punto.x}px`;
        this.div.style.top = `${punto.y}px`;
      }
    }

    onRemove() {
      this.div?.remove();
      this.div = null;
    }
  };

  return ClaseTarjetaSitio;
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
    // Sin el botón "Mapa/Satélite" para que quede más limpio.
    mapTypeControl: false,
  });

  const TarjetaSitio = obtenerClaseTarjetaSitio();
  let tarjetaAbierta = null;
  let sitioAbierto = null;
  const cerrarTarjeta = () => {
    tarjetaAbierta?.setMap(null);
    tarjetaAbierta = null;
    sitioAbierto = null;
  };
  mapa.addListener('click', cerrarTarjeta);

  const marcadores = SITIOS_INTERES_2026.map((sitio) => {
    const marcador = new google.maps.Marker({
      position: { lat: sitio.lat, lng: sitio.lng },
      map: mapa,
      title: sitio.nombre,
    });
    marcador.addListener('click', () => {
      const yaAbierta = sitioAbierto === sitio;
      cerrarTarjeta();
      if (yaAbierta) return;
      tarjetaAbierta = new TarjetaSitio(sitio, mapa, cerrarTarjeta);
      sitioAbierto = sitio;
      marcador.setAnimation(google.maps.Animation.BOUNCE);
      setTimeout(() => marcador.setAnimation(null), 700);
    });
    return { sitio, marcador };
  });

  const ajustarIconos = () => {
    const tam = tamanoIcono(mapa.getZoom());
    marcadores.forEach(({ sitio, marcador }) => {
      marcador.setIcon({
        url: sitio.icono,
        scaledSize: new google.maps.Size(tam, tam),
        anchor: new google.maps.Point(tam / 2, tam),
      });
    });
  };
  ajustarIconos();
  mapa.addListener('zoom_changed', ajustarIconos);

  // Dentro de Street View (al arrastrar el muñeco amarillo) nuestros iconos
  // grandes se veían descomunales de lejos, porque Google los pinta ahí tal
  // cual, a su tamaño real. Un marcador SIN icono propio, en cambio, Google
  // lo pinta en Street View como una banderita con el nombre y la distancia
  // — justo lo que hace falta — así que al entrar le quitamos el icono (y
  // al salir se lo devolvemos).
  const streetView = mapa.getStreetView();
  streetView.addListener('visible_changed', () => {
    if (streetView.getVisible()) {
      marcadores.forEach(({ marcador }) => marcador.setIcon(null));
    } else {
      ajustarIconos();
    }
  });

  // shortcut: los actos del programa ya traen lat/lng (ver js/lugares-2026.js)
  // para cuando se quieran pintar también en este mapa, aparte de estos sitios.
}
