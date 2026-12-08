import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';
import { CATEGORIAS, categoria } from '../categorias.js';
import { skeletonFilas } from '../skeleton.js';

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

export async function render(root) {
  root.innerHTML = `
    <div class="skeleton" style="height:84px;border-radius:var(--r-lg);margin-bottom:14px;background:var(--piedra)"></div>
    <div class="stats-fila">
      <div class="stat-card skeleton" style="height:92px"></div>
      <div class="stat-card skeleton" style="height:92px"></div>
    </div>
    ${skeletonFilas(4)}
  `;
  const actos = await fetchActos();
  const favoritos = getFavoritos();
  const ahora = new Date();
  const fiestas = infoFiestas();

  const actosHoy = fiestas.enFiestas
    ? actos.filter((a) => new Date(a.start_time).toDateString() === ahora.toDateString())
    : actos;

  const filtrados = filtro ? actos.filter((a) => a.categoria === filtro) : actos;
  const siguiente = filtrados.find((a) => new Date(a.start_time) >= ahora) || filtrados[0];
  const simultaneos = siguiente
    ? filtrados.filter(
        (a) => a.id !== siguiente.id && Math.abs(new Date(a.start_time) - new Date(siguiente.start_time)) < 30 * 60 * 1000
      )
    : [];
  const resto = filtrados.filter((a) => a.id !== siguiente?.id && !simultaneos.includes(a)).slice(0, 12);

  root.innerHTML = `
    <button class="cta-hero" id="cta-ver-programa">
      <div class="texto">
        <h2>Ver programa completo</h2>
        <p>${actosHoy.length} actos ${fiestas.enFiestas ? 'hoy' : 'en el programa'} en Huesca</p>
      </div>
      <span class="flecha-circulo">${icon('flecha', { size: 20 })}</span>
    </button>

    <div class="stats-fila">
      <div class="stat-card acento">
        <div class="numero">${fiestas.enFiestas ? `${fiestas.dia}<span class="sub">/7</span>` : fiestas.diasRestantes}</div>
        <div class="etiqueta">${fiestas.enFiestas ? 'Día de fiestas' : 'Días para San Lorenzo'}</div>
      </div>
      <div class="stat-card">
        <div class="numero">${favoritos.length}</div>
        <div class="etiqueta">Actos guardados</div>
      </div>
    </div>

    <div class="seccion-titulo">Explora por tipo</div>
    <div class="filtros-scroll" id="explora"></div>

    <div id="lista-actos">
      ${siguiente ? bloque('Lo siguiente', [siguiente], favoritos) : `<p class="estado-vacio">No hay actos para este filtro.</p>`}
      ${simultaneos.length ? bloque('A la vez', simultaneos, favoritos) : ''}
      ${resto.length ? bloque('Resto del día', resto, favoritos) : ''}
    </div>
  `;

  const explora = root.querySelector('#explora');
  explora.innerHTML = CATEGORIAS.filter((c) => c.id !== 'otro')
    .map(
      (c) => `
      <button class="chip-filtro ${filtro === c.id ? 'activo' : ''}" data-cat="${c.id}" style="--chip-color:${c.color}">
        <span class="punto" style="background:${c.color}"></span>${c.nombre}
      </button>`
    )
    .join('');
  explora.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      filtro = filtro === btn.dataset.cat ? null : btn.dataset.cat;
      render(root);
    });
  });

  root.querySelector('#cta-ver-programa').addEventListener('click', () => {
    location.hash = '#semana';
  });

  root.querySelectorAll('[data-fav]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorito(btn.dataset.fav);
      render(root);
    });
  });
}

function bloque(titulo, actos, favoritos) {
  if (!actos.length) return '';
  return `
    <div class="seccion-titulo" style="font-size:0.95rem;margin-top:18px">${titulo}</div>
    ${actos.map((a) => tarjeta(a, favoritos.includes(a.id))).join('')}
  `;
}

function tarjeta(acto, esFavorito) {
  const hora = new Date(acto.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const estado = acto.estado || 'pendiente';
  const cat = categoria(acto.categoria);
  return `
    <div class="fila-acto" style="--cat-color:${cat.color}">
      <div class="icono-cat">${icon(cat.icono, { size: 20 })}</div>
      <div class="cuerpo">
        <div class="hora">${hora} · ${cat.nombre}</div>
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
