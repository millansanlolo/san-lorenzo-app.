import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { CATEGORIAS_2026_LISTA as CATEGORIAS, categoria2026 as categoria } from '../categorias-2026.js';
import { arteSVG } from '../arte.js';
import { skeletonFilas } from '../skeleton.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { escapar, obtenerPerfil } from '../util.js';

let filtro = null;

function saludoSegunHora() {
  const h = new Date().getHours();
  let saludo;
  if (h < 6) saludo = 'Buenas noches';
  else if (h < 13) saludo = 'Buenos días';
  else if (h < 20) saludo = 'Buenas tardes';
  else saludo = 'Buenas noches';
  const { nombre } = obtenerPerfil();
  return nombre ? `${saludo}, ${escapar(nombre)}` : saludo;
}

export async function render(root) {
  root.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:18px">
      <div style="display:flex;align-items:center;gap:10px">
        <div class="skeleton" style="width:42px;height:42px;border-radius:50%"></div>
        <div><div class="skeleton-linea" style="width:90px;height:8px;margin-bottom:6px"></div><div class="skeleton-linea" style="width:120px;height:12px"></div></div>
      </div>
      <div style="display:flex;gap:8px">
        <div class="skeleton" style="width:42px;height:42px;border-radius:50%"></div>
        <div class="skeleton" style="width:42px;height:42px;border-radius:50%"></div>
      </div>
    </div>
    <div class="skeleton-linea" style="width:80%;height:22px;margin-bottom:18px"></div>
    <div class="skeleton" style="height:46px;border-radius:999px;margin-bottom:16px"></div>
    ${skeletonFilas(4)}
  `;
  const actos = await fetchActos();
  const favoritos = getFavoritos();

  const filtrados = filtro ? actos.filter((a) => a.categoria === filtro) : actos;
  // Es el programa ya celebrado de 2026, no uno en marcha: en vez de
  // buscar "lo que viene ahora mismo" (no tendría sentido, ya pasó todo),
  // se entra siempre por el primer acto, como punto de partida del
  // recorrido.
  const siguiente = filtrados[0];
  const simultaneos = siguiente
    ? filtrados.filter(
        (a) => a.id !== siguiente.id && Math.abs(new Date(a.start_time) - new Date(siguiente.start_time)) < 30 * 60 * 1000
      )
    : [];
  const resto = filtrados.filter((a) => a.id !== siguiente?.id && !simultaneos.includes(a)).slice(0, 12);

  root.innerHTML = `
    ${cabeceraHTML({
      eyebrow: 'San Lorenzo 2026',
      nombre: saludoSegunHora(),
    })}

    ${titular('Encuentra tu', 'San Lorenzo', 'de hoy')}

    <div class="buscador es-atajo" id="ir-buscar" role="button" tabindex="0">
      ${icon('lupa', { size: 18 })}
      <span class="marcador-texto">Buscar actos, peñas, lugares…</span>
    </div>

    <div class="filtros-scroll" id="explora"></div>

    <div id="lista-actos">
      ${siguiente ? bloqueHero(siguiente, favoritos) : `<p class="estado-vacio">No hay actos para este filtro.</p>`}
      ${simultaneos.length ? bloqueMini('A la vez', simultaneos, favoritos) : ''}
      ${resto.length ? bloqueMini('Resto del día', resto, favoritos) : ''}
    </div>
  `;

  conectarCabecera(root);

  const explora = root.querySelector('#explora');
  explora.innerHTML = CATEGORIAS.filter((c) => c.id !== 'otro')
    .map((c) => `<button class="chip-filtro ${filtro === c.id ? 'activo' : ''}" data-cat="${c.id}">${c.nombre}</button>`)
    .join('');
  explora.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      filtro = filtro === btn.dataset.cat ? null : btn.dataset.cat;
      render(root);
    });
  });

  root.querySelector('#ir-buscar').addEventListener('click', () => { location.hash = '#buscar'; });

  const irSemana = root.querySelector('#ir-semana');
  if (irSemana) irSemana.addEventListener('click', () => { location.hash = '#semana'; });

  root.querySelectorAll('[data-fav]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorito(btn.dataset.fav);
      render(root);
    });
  });
}

function bloqueHero(acto, favoritos) {
  return `
    <div class="seccion-titulo" style="margin-bottom:12px">Lo siguiente</div>
    ${tarjetaHero(acto, favoritos.includes(acto.id))}
  `;
}

function bloqueMini(titulo, actos, favoritos) {
  if (!actos.length) return '';
  return `
    <div class="seccion-titulo" style="font-size:0.95rem;margin-top:18px">${titulo}</div>
    ${actos.map((a) => filaMini(a, favoritos.includes(a.id))).join('')}
  `;
}

function tarjetaHero(acto, esFavorito) {
  const hora = new Date(acto.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const cat = categoria(acto.categoria);
  return `
    <div class="tarjeta-hero">
      <div class="arte">${arteSVG(acto.categoria, cat.color, 390)}</div>
      <div class="capa"></div>
      <div class="etiqueta"><span class="punto-ico">${icon(cat.icono, { size: 11 })}</span>${cat.nombre}</div>
      <button class="fav" data-fav="${escapar(acto.id)}" aria-label="Guardar">${icon('estrella', { size: 17, relleno: esFavorito })}</button>
      <div class="info">
        <div>
          <h3>${escapar(acto.title)}</h3>
          <p>${escapar(acto.location || '')}</p>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="hora-grande">${hora}</div>
          <button class="siguiente" id="ir-semana" aria-label="Ver programa completo">${icon('flecha', { size: 16 })}</button>
        </div>
      </div>
    </div>
  `;
}

function filaMini(acto, esFavorito) {
  const hora = new Date(acto.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const estado = acto.estado || 'pendiente';
  const cat = categoria(acto.categoria);
  return `
    <div class="fila-acto">
      <div class="icono-cat">${arteSVG(acto.categoria, cat.color, 64)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${hora} · ${cat.nombre}</div>
        <h3>${escapar(acto.title)}</h3>
        <div class="meta">
          ${estado !== 'pendiente' ? `<span class="badge ${estado}">${estado}</span>` : ''}
          ${acto.location ? `<span>${escapar(acto.location)}</span>` : ''}
        </div>
      </div>
      <button class="accion-lateral ${esFavorito ? 'activa' : ''}" data-fav="${escapar(acto.id)}" aria-label="Guardar">
        ${icon('estrella', { size: 17, relleno: esFavorito })}
      </button>
    </div>
  `;
}
