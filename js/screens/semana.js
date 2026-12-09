import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { categoria } from '../categorias.js';
import { arteSVG } from '../arte.js';
import { skeletonFilas } from '../skeleton.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';

const DIAS = ['09', '10', '11', '12', '13', '14', '15'];
const LETRAS = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
const NOMBRES = {
  '09': 'Almuerzo laurentino y chupinazo',
  '10': 'Día grande',
  '11': 'Fiesta del Comercio',
  '12': 'Parques y actividad infantil',
  '13': 'Pasacalles y vaquillas',
  '14': 'Barrios',
  '15': 'Despedida al Santo',
};

let diaActivo = '09';

export async function render(root) {
  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2027', nombre: 'Semana' })}
    ${titular('Tu semana', 'laurentina')}
    <p class="subtitulo-pantalla">9 – 15 de agosto</p>
    ${skeletonFilas(5)}
  `;
  conectarCabecera(root);
  const [actos, favoritos] = [await fetchActos(), getFavoritos()];

  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2027', nombre: 'Semana' })}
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
        : `<p class="estado-vacio">Todavía no hay actos cargados para este día. Esto se rellena cuando haya programa confirmado de 2027.</p>`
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
        <h3>${acto.title}</h3>
        <div class="meta">${acto.location ? `<span>${acto.location}</span>` : ''}</div>
      </div>
      <button class="accion-lateral ${esFavorito ? 'activa' : ''}" data-fav="${acto.id}" aria-label="Guardar">
        ${icon('estrella', { size: 17, relleno: esFavorito })}
      </button>
    </div>
  `;
}
