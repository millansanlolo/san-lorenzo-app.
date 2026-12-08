import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { categoria } from '../categorias.js';
import { skeletonFilas } from '../skeleton.js';

export async function render(root) {
  root.innerHTML = `
    <div class="titulo-pantalla">Guardado</div>
    <p class="subtitulo-pantalla">Tu itinerario, guardado en este móvil — sin cuenta</p>
    ${skeletonFilas(2)}
  `;
  const [actos, favoritos] = [await fetchActos(), getFavoritos()];
  const mios = actos.filter((a) => favoritos.includes(a.id)).sort((a, b) => new Date(a.start_time) - new Date(b.start_time));

  root.innerHTML = `
    <div class="titulo-pantalla">Guardado</div>
    <p class="subtitulo-pantalla">Tu itinerario, guardado en este móvil — sin cuenta</p>
    ${
      mios.length
        ? mios.map((a) => tarjeta(a)).join('')
        : `<p class="estado-vacio">Todavía no has guardado nada. Toca la estrella en cualquier acto de Hoy o Semana.</p>`
    }
  `;

  root.querySelectorAll('[data-quitar]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleFavorito(btn.dataset.quitar);
      render(root);
    });
  });
}

function tarjeta(acto) {
  const hora = new Date(acto.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const dia = new Date(acto.start_time).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
  const cat = categoria(acto.categoria);
  return `
    <div class="fila-acto" style="--cat-color:${cat.color}">
      <div class="icono-cat">${icon(cat.icono, { size: 20 })}</div>
      <div class="cuerpo">
        <div class="hora">${dia} · ${hora}</div>
        <h3>${acto.title}</h3>
        <div class="meta">${acto.location ? `<span>${acto.location}</span>` : ''}</div>
      </div>
      <button class="accion-lateral activa" data-quitar="${acto.id}" aria-label="Quitar">
        ${icon('equis', { size: 16 })}
      </button>
    </div>
  `;
}
