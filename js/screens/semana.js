import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { categoria } from '../categorias.js';
import { skeletonFilas } from '../skeleton.js';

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
    <div class="titulo-pantalla">Semana</div>
    <p class="subtitulo-pantalla">9 – 15 de agosto</p>
    ${skeletonFilas(5)}
  `;
  const [actos, favoritos] = [await fetchActos(), getFavoritos()];

  root.innerHTML = `
    <div class="titulo-pantalla">Semana</div>
    <p class="subtitulo-pantalla">9 – 15 de agosto</p>
    <div class="dias-semana" id="dias"></div>
    <div id="lista-dia"></div>
  `;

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
    <div class="fila-acto" style="--cat-color:${cat.color}">
      <div class="icono-cat">${icon(cat.icono, { size: 20 })}</div>
      <div class="cuerpo">
        <div class="hora">${hora} · ${cat.nombre}</div>
        <h3>${acto.title}</h3>
        <div class="meta">${acto.location ? `<span>${acto.location}</span>` : ''}</div>
      </div>
      <button class="accion-lateral ${esFavorito ? 'activa' : ''}" data-fav="${acto.id}" aria-label="Guardar">
        ${icon('estrella', { size: 17, relleno: esFavorito })}
      </button>
    </div>
  `;
}
