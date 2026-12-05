import { icon } from './icons.js';

const PANTALLAS = {
  hoy: { modulo: () => import('./screens/hoy.js'), etiqueta: 'Hoy', icono: 'sol' },
  semana: { modulo: () => import('./screens/semana.js'), etiqueta: 'Semana', icono: 'calendario' },
  mapa: { modulo: () => import('./screens/mapa.js'), etiqueta: 'Mapa', icono: 'pin' },
  'mi-san-lorenzo': { modulo: () => import('./screens/mi-san-lorenzo.js'), etiqueta: 'Mi San Lorenzo', icono: 'estrella' },
  guia: { modulo: () => import('./screens/guia.js'), etiqueta: 'Guía', icono: 'libro' },
};

const app = document.getElementById('app');
const nav = document.getElementById('nav');

nav.innerHTML = Object.entries(PANTALLAS)
  .map(
    ([clave, p]) => `
      <button data-screen="${clave}">
        ${icon(p.icono, { size: 20 })}
        <span>${p.etiqueta}</span>
      </button>`
  )
  .join('');

async function mostrar(pantalla) {
  nav.querySelectorAll('button').forEach((b) => b.classList.toggle('active', b.dataset.screen === pantalla));
  const modulo = await PANTALLAS[pantalla].modulo();
  modulo.render(app);
  history.replaceState(null, '', `#${pantalla}`);
  window.scrollTo(0, 0);
}

nav.querySelectorAll('button').forEach((btn) => {
  btn.addEventListener('click', () => mostrar(btn.dataset.screen));
});

const inicial = location.hash.replace('#', '') || 'hoy';
mostrar(PANTALLAS[inicial] ? inicial : 'hoy');
