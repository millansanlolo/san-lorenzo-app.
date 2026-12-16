import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { categoria2026 as categoria } from '../categorias-2026.js';
import { arteSVG } from '../arte.js';
import { skeletonFilas } from '../skeleton.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { escapar } from '../util.js';

export async function render(root) {
  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Guardado' })}
    ${titular('Tu', 'San Lorenzo', 'guardado')}
    <p class="subtitulo-pantalla">Tu propio itinerario para vivir las fiestas</p>
    ${skeletonFilas(2)}
  `;
  conectarCabecera(root);
  const [actos, favoritos] = [await fetchActos(), getFavoritos()];
  const mios = actos.filter((a) => favoritos.includes(a.id)).sort((a, b) => new Date(a.start_time) - new Date(b.start_time));

  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Guardado' })}
    ${titular('Tu', 'San Lorenzo', 'guardado')}
    <p class="subtitulo-pantalla">Tu propio itinerario para vivir las fiestas</p>
    ${
      mios.length
        ? mios.map((a) => tarjeta(a)).join('')
        : `<p class="estado-vacio">Todavía no has guardado nada. Toca la estrella en cualquier acto de Hoy o Semana.</p>`
    }
  `;
  conectarCabecera(root);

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
    <div class="fila-acto">
      <div class="icono-cat">${arteSVG(acto.categoria, cat.color, 64)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${dia} · ${hora}</div>
        <h3>${escapar(acto.title)}</h3>
        <div class="meta">${acto.location ? `<span>${escapar(acto.location)}</span>` : ''}</div>
      </div>
      <button class="accion-lateral activa" data-quitar="${escapar(acto.id)}" aria-label="Quitar">
        ${icon('equis', { size: 16 })}
      </button>
    </div>
  `;
}
