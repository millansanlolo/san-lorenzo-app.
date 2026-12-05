import { fetchActos, getFavoritos, toggleFavorito } from '../data.js';
import { icon } from '../icons.js';

const CATEGORIAS = [
  { id: 'tradicional', nombre: 'Tradición', icono: 'laurel', tono: 'tono-oscuro' },
  { id: 'infantil', nombre: 'Familiar', icono: 'gente', tono: 'tono-claro' },
  { id: 'musica', nombre: 'Música', icono: 'nota', tono: 'tono-carbon' },
  { id: 'taurino', nombre: 'Taurino', icono: 'cuernos', tono: 'tono-oscuro' },
];
const CATEGORIA_POR_ID = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c]));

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
  root.innerHTML = `<p class="estado-vacio">Cargando el programa…</p>`;
  const actos = await fetchActos();
  const favoritos = getFavoritos();
  const ahora = new Date();
  const fiestas = infoFiestas();

  const actosHoy = fiestas.enFiestas
    ? actos.filter((a) => new Date(a.start_time).toDateString() === ahora.toDateString())
    : actos;

  const filtrados = filtro ? actos.filter((a) => a.categoria === filtro) : actos;
  const siguiente = filtrados.find((a) => new Date(a.start_time) >= ahora);
  const simultaneos = siguiente
    ? filtrados.filter(
        (a) => a.id !== siguiente.id && Math.abs(new Date(a.start_time) - new Date(siguiente.start_time)) < 30 * 60 * 1000
      )
    : [];
  const resto = filtrados.filter((a) => a.id !== siguiente?.id && !simultaneos.includes(a));

  root.innerHTML = `
    <button class="cta-hero" id="cta-ver-programa">
      <div class="texto">
        <h2>Ver programa</h2>
        <p>${actosHoy.length} actos ${fiestas.enFiestas ? 'hoy' : 'en el programa'} en Huesca</p>
      </div>
      <span class="flecha-circulo">${icon('flecha', { size: 20 })}</span>
    </button>

    <div class="stats-fila">
      <div class="stat-card oscura">
        <div class="numero">${fiestas.enFiestas ? `${fiestas.dia}<span class="sub">/7</span>` : fiestas.diasRestantes}</div>
        <div class="etiqueta">${fiestas.enFiestas ? 'Día de fiestas' : 'Días para San Lorenzo'}</div>
      </div>
      <div class="stat-card clara">
        <div class="numero">${favoritos.length}</div>
        <div class="etiqueta">Actos guardados</div>
      </div>
    </div>

    <div class="seccion-titulo">Explora</div>
    <p class="seccion-subtitulo">Actos por tipo</p>
    <div class="explora-scroll" id="explora"></div>

    <div id="lista-actos">
      ${siguiente ? bloque('Lo siguiente', [siguiente], favoritos) : `<p class="estado-vacio">No hay más actos para este filtro.</p>`}
      ${simultaneos.length ? bloque('A la vez', simultaneos, favoritos) : ''}
      ${bloque('Resto del día', resto, favoritos)}
    </div>
  `;

  const explora = root.querySelector('#explora');
  explora.innerHTML = CATEGORIAS.map(
    (c) => `
      <button class="chip-categoria ${c.tono} ${filtro === c.id ? 'activo' : ''}" data-cat="${c.id}">
        <span class="mancha"></span>
        <span class="icono-circulo">${icon(c.icono, { size: 18 })}</span>
        <span class="nombre">${c.nombre}</span>
      </button>`
  ).join('');
  explora.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      filtro = filtro === btn.dataset.cat ? null : btn.dataset.cat;
      render(root);
    });
  });

  root.querySelector('#cta-ver-programa').addEventListener('click', () => {
    root.querySelector('#lista-actos').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  root.querySelectorAll('[data-fav]').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleFavorito(btn.dataset.fav);
      render(root);
    });
  });
}

function bloque(titulo, actos, favoritos) {
  if (!actos.length) return '';
  return `
    <div class="seccion-titulo" style="font-size:1rem;margin-top:20px">${titulo}</div>
    ${actos.map((a) => tarjeta(a, favoritos.includes(a.id))).join('')}
  `;
}

function tarjeta(acto, esFavorito) {
  const hora = new Date(acto.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const estado = acto.estado || 'pendiente';
  const cat = CATEGORIA_POR_ID[acto.categoria];
  return `
    <div class="card">
      <div class="hora">${hora}</div>
      <h3>${acto.title}</h3>
      <div class="meta">
        <span class="badge ${estado}">${estado}</span>
        ${cat ? `<span class="badge">${cat.nombre}</span>` : ''}
        ${acto.location ? `<span>${acto.location}</span>` : ''}
      </div>
      <button class="accion-tarjeta" data-fav="${acto.id}">
        ${icon('estrella', { size: 15, relleno: esFavorito })} ${esFavorito ? 'En Mi San Lorenzo' : 'Añadir a Mi San Lorenzo'}
      </button>
    </div>
  `;
}
