import { icon } from './icons.js';

// Pestañas de la barra inferior — 5, patrón estándar de app de evento.
const PESTANAS = {
  hoy: { modulo: () => import('./screens/hoy.js'), etiqueta: 'Hoy', icono: 'sol' },
  semana: { modulo: () => import('./screens/semana.js'), etiqueta: 'Semana', icono: 'calendario' },
  mapa: { modulo: () => import('./screens/mapa.js'), etiqueta: 'Mapa', icono: 'pin' },
  guardado: { modulo: () => import('./screens/mi-san-lorenzo.js'), etiqueta: 'Guardado', icono: 'estrella' },
  mas: { modulo: () => import('./screens/mas.js'), etiqueta: 'Más', icono: 'menu' },
};

// Pantallas secundarias, accesibles desde "Más" o desde la barra superior —
// no ocupan pestaña propia, pero usan el mismo router por hash.
const SECUNDARIAS = {
  buscar: { modulo: () => import('./screens/buscar.js') },
  penas: { modulo: () => import('./screens/penas.js') },
  practica: { modulo: () => import('./screens/practica.js') },
  guia: { modulo: () => import('./screens/guia.js') },
  ajustes: { modulo: () => import('./screens/ajustes.js') },
  archivo2026: { modulo: () => import('./screens/archivo-2026.js') },
  borrador2027: { modulo: () => import('./screens/borrador-2027.js') },
  bienvenida: { modulo: () => import('./screens/bienvenida.js') },
};

const TODAS = { ...PESTANAS, ...SECUNDARIAS };

// Ya no hay barra superior fija con un título dinámico — cada pantalla
// pinta su propia cabecera — pero el título de la pestaña del navegador
// (o de la app en el selector de tareas) sigue siendo útil.
const TITULOS = {
  semana: 'Semana',
  mapa: 'Mapa',
  guardado: 'Guardado',
  mas: 'Más',
  buscar: 'Buscar',
  penas: 'Peñas',
  practica: 'Información práctica',
  guia: 'Guía cultural',
  ajustes: 'Notificaciones',
  archivo2026: 'San Lorenzo 2026',
  borrador2027: 'Borrador 2027',
  bienvenida: 'Tu perfil',
};

// La primera vez que se abre la app (sin nombre guardado) no se puede
// entrar a ninguna pantalla sin pasar antes por la de bienvenida.
function tienePerfil() {
  try {
    // Lectura directa (no el helper de util.js, que ante un fallo de
    // almacenamiento devuelve "sin nombre" — aquí, al revés, un fallo no
    // debe bloquear la app entera en un bucle de bienvenida sin salida).
    return !!localStorage.getItem('san-lorenzo:nombre');
  } catch {
    return true;
  }
}

const app = document.getElementById('app');
const nav = document.getElementById('nav');

// Píldora flotante: solo icono + etiqueta accesible (oculta visualmente),
// como en cualquier barra inferior minimalista — el texto visible ya no
// cabe ni hace falta con 5 botones circulares.
nav.innerHTML = Object.entries(PESTANAS)
  .map(
    ([clave, p]) => `
      <button data-screen="${clave}" aria-label="${p.etiqueta}">
        ${icon(p.icono, { size: 20 })}
        <span class="etiqueta-oculta">${p.etiqueta}</span>
      </button>`
  )
  .join('');

export async function mostrar(pantalla) {
  if (!TODAS[pantalla]) pantalla = 'hoy';
  const primeraVez = pantalla !== 'bienvenida' && !tienePerfil();
  if (primeraVez) pantalla = 'bienvenida';
  // Durante la bienvenida forzada (primera vez) no tiene sentido mostrar la
  // barra inferior — no hay a dónde ir todavía.
  nav.style.display = primeraVez ? 'none' : '';
  // Las pantallas secundarias (Buscar, Peñas, Guía...) no tienen pestaña
  // propia — se cuelgan visualmente de "Más", que es de donde se llega a
  // casi todas ellas, para que la barra inferior no se quede sin ninguna
  // pestaña marcada.
  const pestanaActiva = PESTANAS[pantalla] ? pantalla : 'mas';
  nav.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.screen === pestanaActiva));
  document.title = pantalla === 'hoy' ? 'San Lorenzo 2027' : `${TITULOS[pantalla] || 'San Lorenzo 2027'} · San Lorenzo 2027`;
  const modulo = await TODAS[pantalla].modulo();
  await modulo.render(app);
  history.replaceState(null, '', `#${pantalla}`);
  window.scrollTo(0, 0);
}

nav.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => mostrar(btn.dataset.screen));
});

window.addEventListener('hashchange', () => {
  const pantalla = location.hash.replace('#', '') || 'hoy';
  mostrar(pantalla);
});

const inicial = location.hash.replace('#', '') || 'hoy';
mostrar(TODAS[inicial] ? inicial : 'hoy');
