import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { CATEGORIAS, categoria } from '../categorias.js';
import { arteSVG } from '../arte.js';
import { skeletonFilas } from '../skeleton.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';

let filtro = null;

function infoFiestas() {
  const ahora = new Date();
  const anio = ahora.getFullYear();
  let inicio = new Date(anio, 7, 9);
  let fin = new Date(anio, 7, 15, 23, 59, 59);
  if (ahora > fin) {
    inicio = new Date(anio + 1, 7, 9);
    fin = new Date(anio + 1, 7, 15, 23, 59, 59);
  }
  if (ahora >= inicio && ahora <= fin) {
    return { enFiestas: true, dia: Math.floor((ahora - inicio) / 86400000) + 1 };
  }
  return { enFiestas: false, diasRestantes: Math.ceil((inicio - ahora) / 86400000) };
}

function saludoSegunHora() {
  const h = new Date().getHours();
  if (h < 6) return 'Buenas noches';
  if (h < 13) return 'Buenos días';
  if (h < 20) return 'Buenas tardes';
  return 'Buenas noches';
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
  const ahora = new Date();
  const fiestas = infoFiestas();

  const filtrados = filtro ? actos.filter((a) => a.categoria === filtro) : actos;
  const siguiente = filtrados.find((a) => new Date(a.start_time) >= ahora) || filtrados[0];
  const simultaneos = siguiente
    ? filtrados.filter(
        (a) => a.id !== siguiente.id && Math.abs(new Date(a.start_time) - new Date(siguiente.start_time)) < 30 * 60 * 1000
      )
    : [];
  const resto = filtrados.filter((a) => a.id !== siguiente?.id && !simultaneos.includes(a)).slice(0, 12);

  root.innerHTML = `
    ${cabeceraHTML({
      eyebrow: fiestas.enFiestas ? `Día ${fiestas.dia} de 7 · San Lorenzo 2027` : `Faltan ${fiestas.diasRestantes} días`,
      nombre: saludoSegunHora(),
    })}

    ${titular('Encuentra tu', 'San Lorenzo', 'de hoy')}

    <div class="buscador es-atajo" id="ir-buscar" role="button" tabindex="0">
      ${icon('lupa', { size: 18 })}
      <span class="marcador-texto">Buscar actos, peñas, 2026…</span>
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
      <button class="fav" data-fav="${acto.id}" aria-label="Guardar">${icon('estrella', { size: 17, relleno: esFavorito })}</button>
      <div class="info">
        <div>
          <h3>${acto.title}</h3>
          <p>${acto.location || ''}</p>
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
        <h3>${acto.title}</h3>
        <div class="meta">
          ${estado !== 'pendiente' ? `<span class="badge ${estado}">${estado}</span>` : ''}
          ${acto.location ? `<span>${acto.location}</span>` : ''}
        </div>
      </div>
      <button class="accion-lateral ${esFavorito ? 'activa' : ''}" data-fav="${acto.id}" aria-label="Guardar">
        ${icon('estrella', { size: 17, relleno: esFavorito })}
      </button>
    </div>
  `;
}
