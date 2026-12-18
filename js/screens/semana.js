import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { categoria2026 as categoria } from '../categorias-2026.js';
import { arteSVG } from '../arte.js';
import { skeletonFilas } from '../skeleton.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { DIAS_2026 } from '../data-2026.js';
import { escapar } from '../util.js';

const DIAS = ['09', '10', '11', '12', '13', '14', '15'];
const LETRAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
// Título real de cada día, tal y como venía en el programa oficial de
// 2026 — se deriva de los datos en vez de repetirlo a mano para que no
// pueda quedar desincronizado.
const NOMBRES = Object.fromEntries(DIAS_2026.map((d) => [d.fecha, d.titulo]));

let diaActivo = '09';

// Permite que el buscador deje la Semana lista en un día concreto antes
// de navegar aquí (p. ej. al tocar un resultado de un acto de un día
// distinto al que esté activo).
export function irADia(fecha) {
  diaActivo = fecha;
}

export async function render(root) {
  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Semana' })}
    ${titular('Tu semana', 'laurentina')}
    <p class="subtitulo-pantalla">9 – 15 de agosto</p>
    ${skeletonFilas(5)}
  `;
  conectarCabecera(root);
  const [actos, favoritos] = [await fetchActos(), getFavoritos()];

  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Semana' })}
    ${titular('Tu semana', 'laurentina')}
    <p class="subtitulo-pantalla">9 – 15 de agosto</p>
    <div class="dias-semana" id="dias"></div>
    <div id="lista-dia"></div>
  `;
  conectarCabecera(root);

  const contenedorDias = root.querySelector('#dias');
  DIAS.forEach((d, i) => {
    const btn = document.createElement('button');
    btn.textContent = LETRAS[i];
    btn.className = d === diaActivo ? 'active' : '';
    btn.addEventListener('click', () => {
      diaActivo = d;
      render(root);
    });
    contenedorDias.appendChild(btn);
  });

  const delDia = actos.filter((a) => a.start_time.slice(8, 10) === diaActivo).sort((a, b) => new Date(a.start_time) - new Date(b.start_time));
  const lista = root.querySelector('#lista-dia');
  lista.innerHTML = `
    <div class="seccion-titulo">${diaActivo} de agosto</div>
    <p class="seccion-subtitulo">${NOMBRES[diaActivo] || ''}</p>
    ${
      delDia.length
        ? delDia.map((a) => tarjeta(a, favoritos.includes(a.id))).join('')
        : `<p class="estado-vacio">No hay actos cargados para este día.</p>`
    }
  `;

  lista.querySelectorAll('[data-fav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleFavorito(btn.dataset.fav);
      render(root);
    });
  });
}

function tarjeta(acto, esFavorito) {
  const hora = new Date(acto.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const cat = categoria(acto.categoria);
  return `
    <div class="fila-acto">
      <div class="icono-cat">${arteSVG(acto.categoria, cat.color, 64)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${hora} · ${cat.nombre}</div>
        <h3>${escapar(acto.title)}</h3>
        <div class="meta">${acto.location ? `<span>${escapar(acto.location)}</span>` : ''}</div>
      </div>
      <button class="accion-lateral ${esFavorito ? 'activa' : ''}" data-fav="${escapar(acto.id)}" aria-label="Guardar">
        ${icon('estrella', { size: 17, relleno: esFavorito })}
      </button>
    </div>
  `;
}
