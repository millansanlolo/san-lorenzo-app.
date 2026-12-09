import { icon } from './icons.js';

// Cabecera personalizada de las 5 pestañas principales (Hoy, Semana, Mapa,
// Guardado, Más) — sustituye a la antigua barra superior fija. Se pinta
// dentro del propio contenido (no flota), con el mismo avatar de laurel en
// todas las pestañas para que se note que es "la casa", y dos accesos
// rápidos que de verdad llevan a algo (notificaciones y buscador global),
// no son decoración.
function avatarLaurel() {
  return `
    <svg width="20" height="20" viewBox="0 0 100 100" fill="none" stroke="currentColor">
      <path d="M50 92 C40 70 44 45 50 18" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="41" cy="79" rx="13" ry="5.4" fill="currentColor" stroke="none" transform="rotate(-38 41 79)"/>
      <ellipse cx="59" cy="67" rx="13" ry="5.4" fill="currentColor" stroke="none" transform="rotate(38 59 67)"/>
      <ellipse cx="40" cy="53" rx="12" ry="5" fill="currentColor" stroke="none" transform="rotate(-32 40 53)"/>
      <ellipse cx="59" cy="41" rx="12" ry="5" fill="currentColor" stroke="none" transform="rotate(32 59 41)"/>
    </svg>`;
}

/** Pinta la cabecera (avatar + texto + acciones) dentro de `root` y
 * devuelve el HTML del resto de la pantalla para que cada screen añada lo
 * suyo a continuación — se usa con `root.insertAdjacentHTML('beforeend', …)`
 * o simplemente anteponiendo esta cadena al resto del render. */
export function cabeceraHTML({ eyebrow, nombre }) {
  return `
    <div class="cabecera">
      <div class="perfil">
        <div class="avatar">${avatarLaurel()}</div>
        <div class="saludo">
          <div class="eyebrow">${eyebrow}</div>
          <div class="nombre">${nombre}</div>
        </div>
      </div>
      <div class="acciones-cab">
        <button class="btn-circular" id="cab-noti" aria-label="Notificaciones">${icon('campana', { size: 18 })}<span class="punto-noti-cab"></span></button>
        <button class="btn-circular" id="cab-buscar" aria-label="Buscar">${icon('lupa', { size: 18 })}</button>
      </div>
    </div>`;
}

/** Conecta los dos botones de la cabecera — llamar después de insertar el
 * HTML de `cabeceraHTML` en el DOM. */
export function conectarCabecera(root) {
  root.querySelector('#cab-noti')?.addEventListener('click', () => { location.hash = '#ajustes'; });
  root.querySelector('#cab-buscar')?.addEventListener('click', () => { location.hash = '#buscar'; });
}

/** Titular mixto: texto normal + una palabra en itálica (Fraunces) +
 * texto normal opcional al final — el signo visual de esta nueva estética. */
export function titular(antes, acento, despues = '') {
  return `<h1 class="titular">${antes} <span class="script">${acento}</span>${despues ? ' ' + despues : ''}</h1>`;
}
