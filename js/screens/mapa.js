import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { GOOGLE_MAPS_API_KEY } from '../config.js';

const HUESCA = { lat: 42.1401, lng: -0.4089 };
const CONFIGURADO = GOOGLE_MAPS_API_KEY && !GOOGLE_MAPS_API_KEY.includes('TU-GOOGLE-MAPS-API-KEY');
let googleMapsCargado = null;

// Sitios de interés que añades tú a mano (botones/peñas, servicios...),
// aparte de los actos del programa oficial. Se guardan en este propio
// dispositivo (localStorage) — no los ve nadie más todavía. Cuando tengas
// los que quieras, usa "Exportar" y pégamelos en el chat para añadirlos al
// código y que los vea todo el mundo.
const PUNTOS_KEY = 'san-lorenzo:puntos-interes';
const TIPOS_PUNTO = {
  servicio: { nombre: 'Servicio (baños, info, parking...)', pin: 'https://maps.google.com/mapfiles/ms/icons/blue-dot.png' },
  pena: { nombre: 'Peña o caseta', pin: 'https://maps.google.com/mapfiles/ms/icons/orange-dot.png' },
  otro: { nombre: 'Otro punto de interés', pin: 'https://maps.google.com/mapfiles/ms/icons/red-dot.png' },
};

function getPuntos() {
  try {
    return JSON.parse(localStorage.getItem(PUNTOS_KEY) || '[]');
  } catch {
    return [];
  }
}

function setPuntos(puntos) {
  try {
    localStorage.setItem(PUNTOS_KEY, JSON.stringify(puntos));
  } catch {
    // almacenamiento lleno o bloqueado (navegación privada): se pierde al
    // recargar, pero la pantalla sigue funcionando
  }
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
    <div class="herramientas-mapa">
      <button class="chip-filtro" id="btn-editar" type="button">Añadir sitio</button>
      <button class="chip-filtro" id="btn-exportar" type="button">Exportar</button>
    </div>
    <p class="subtitulo-pantalla" id="aviso-editar" hidden>Toca el mapa para añadir un punto ahí.</p>
    <div id="mapa-lienzo"></div>
    <div id="form-punto" class="card" hidden></div>`;
  conectarCabecera(root);
  // El SDK de Google Maps necesita que el contenedor exista en el DOM antes de iniciarse
  const mapa = new google.maps.Map(root.querySelector('#mapa-lienzo'), {
    center: HUESCA,
    zoom: 15,
  });

  let puntos = getPuntos();
  let marcadores = [];

  function pintarPuntos() {
    marcadores.forEach((m) => m.setMap(null));
    marcadores = puntos.map((p) => {
      const tipo = TIPOS_PUNTO[p.tipo] || TIPOS_PUNTO.otro;
      const marcador = new google.maps.Marker({ position: { lat: p.lat, lng: p.lng }, map: mapa, icon: tipo.pin, title: p.nombre });
      marcador.addListener('click', () => {
        const info = new google.maps.InfoWindow({
          content: `<strong>${p.nombre}</strong><br>${tipo.nombre}<br><button id="borrar-${p.id}">Eliminar</button>`,
        });
        info.open(mapa, marcador);
        google.maps.event.addListenerOnce(info, 'domready', () => {
          document.getElementById(`borrar-${p.id}`)?.addEventListener('click', () => {
            puntos = puntos.filter((x) => x.id !== p.id);
            setPuntos(puntos);
            info.close();
            pintarPuntos();
          });
        });
      });
      return marcador;
    });
  }
  pintarPuntos();

  let editando = false;
  const btnEditar = root.querySelector('#btn-editar');
  const aviso = root.querySelector('#aviso-editar');
  const formPunto = root.querySelector('#form-punto');

  btnEditar.addEventListener('click', () => {
    editando = !editando;
    btnEditar.classList.toggle('activo', editando);
    aviso.hidden = !editando;
    if (!editando) formPunto.hidden = true;
  });

  mapa.addListener('click', (e) => {
    if (!editando) return;
    const { lat, lng } = e.latLng.toJSON();
    formPunto.hidden = false;
    formPunto.innerHTML = `
      <h3>Nuevo sitio</h3>
      <input type="text" id="f-nombre" placeholder="Nombre (p. ej. Baños, Peña Zoiti...)" />
      <select id="f-tipo">
        ${Object.entries(TIPOS_PUNTO).map(([id, t]) => `<option value="${id}">${t.nombre}</option>`).join('')}
      </select>
      <div class="form-punto-acciones">
        <button class="btn-primario" id="f-guardar" type="button">Guardar</button>
        <button class="btn-texto" id="f-cancelar" type="button">Cancelar</button>
      </div>`;
    formPunto.querySelector('#f-nombre').focus();
    formPunto.querySelector('#f-cancelar').addEventListener('click', () => {
      formPunto.hidden = true;
    });
    formPunto.querySelector('#f-guardar').addEventListener('click', () => {
      const nombre = formPunto.querySelector('#f-nombre').value.trim();
      if (!nombre) return;
      const tipo = formPunto.querySelector('#f-tipo').value;
      puntos.push({ id: `p-${Date.now()}`, lat, lng, nombre, tipo });
      setPuntos(puntos);
      pintarPuntos();
      formPunto.hidden = true;
    });
  });

  root.querySelector('#btn-exportar').addEventListener('click', async () => {
    if (!puntos.length) {
      alert('Todavía no has añadido ningún punto.');
      return;
    }
    const texto = JSON.stringify(puntos, null, 2);
    try {
      await navigator.clipboard.writeText(texto);
      alert('Copiado. Pégamelo en el chat y los añado para que los vea todo el mundo.');
    } catch {
      prompt('Copia este texto y pégamelo en el chat:', texto);
    }
  });
}
