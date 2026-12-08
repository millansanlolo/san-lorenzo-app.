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
};

const TODAS = { ...PESTANAS, ...SECUNDARIAS };

// Títulos de la barra superior — en "Hoy" se ve el nombre de la app (como
// en la pestaña de inicio de la mayoría de apps); en el resto, el nombre
// de dónde estás, que es más orientativo que repetir siempre la marca.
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
};

const app = document.getElementById('app');
const nav = document.getElementById('nav');
const marcaTexto = document.getElementById('marca-texto');

nav.innerHTML = Object.entries(PESTANAS)
  .map(
    ([clave, p]) => `
      <button data-screen="${clave}">
        ${icon(p.icono, { size: 21 })}
        <span>${p.etiqueta}</span>
      </button>`
  )
  .join('');

export async function mostrar(pantalla) {
  if (!TODAS[pantalla]) pantalla = 'hoy';
  // Las pantallas secundarias (Buscar, Peñas, Guía...) no tienen pestaña
  // propia — se cuelgan visualmente de "Más", que es de donde se llega a
  // casi todas ellas, para que la barra inferior no se quede sin ninguna
  // pestaña marcada.
  const pestanaActiva = PESTANAS[pantalla] ? pantalla : 'mas';
  nav.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.screen === pestanaActiva));
  marcaTexto.textContent = pantalla === 'hoy' ? 'San Lorenzo 2027' : TITULOS[pantalla] || 'San Lorenzo 2027';
  const modulo = await TODAS[pantalla].modulo();
  await modulo.render(app);
  history.replaceState(null, '', `#${pantalla}`);
  window.scrollTo(0, 0);
}

nav.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => mostrar(btn.dataset.screen));
});

document.getElementById('btn-buscar').innerHTML = icon('lupa', { size: 20 });
document.getElementById('btn-buscar').addEventListener('click', () => mostrar('buscar'));

document.getElementById('btn-noti').innerHTML = `${icon('campana', { size: 20 })}<span class="punto-noti"></span>`;
document.getElementById('btn-noti').addEventListener('click', () => mostrar('ajustes'));

window.addEventListener('hashchange', () => {
  const pantalla = location.hash.replace('#', '') || 'hoy';
  mostrar(pantalla);
});

const inicial = location.hash.replace('#', '') || 'hoy';
mostrar(TODAS[inicial] ? inicial : 'hoy');
