import { icon } from '../icons.js';
import {
  PRELAURENTIS_2026,
  FERIA_TAURINA_2026,
  ESCENARIOS_2026,
  SOLEMNE_TRIDUO_2026,
} from '../data-2026.js';

const MODOS = [
  { id: 'prelaurentis', etiqueta: 'Antes (Prelaurentis)' },
  { id: 'triduo', etiqueta: 'Triduo' },
  { id: 'toros', etiqueta: 'Toros y escenarios' },
];

let modo = 'prelaurentis';

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">San Lorenzo 2026</div>
    </div>
    <img src="images/archivo-2026-cabecera.jpg" alt="Multitud con pañoletas verdes frente a la Catedral de Huesca" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:var(--r-lg);margin-bottom:14px" />
    <div class="aviso">
      El día a día ya lo tienes en <strong>Hoy</strong> y <strong>Semana</strong> — aquí está el resto: Prelaurentis, triduo, toros y escenarios.
    </div>

    <div class="filtros-scroll" id="modos" style="margin-bottom:14px"></div>

    <div id="cuerpo"></div>
  `;

  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  const contenedorModos = root.querySelector('#modos');
  contenedorModos.innerHTML = MODOS.map(
    (m) => `<button class="chip-filtro ${modo === m.id ? 'activo' : ''}" data-modo="${m.id}">${m.etiqueta}</button>`
  ).join('');
  contenedorModos.querySelectorAll('[data-modo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      modo = btn.dataset.modo;
      render(root);
    });
  });

  const cuerpo = root.querySelector('#cuerpo');
  if (modo === 'prelaurentis') cuerpo.innerHTML = vistaPrelaurentis();
  else if (modo === 'triduo') cuerpo.innerHTML = vistaTriduo();
  else cuerpo.innerHTML = vistaToros();
}

function vistaPrelaurentis() {
  return `
    <div class="seccion-titulo">Cronología (9 de julio – 8 de agosto)</div>
    <p class="seccion-subtitulo">${PRELAURENTIS_2026.length} hitos previos: Prelaurentis y Pórtico laurentino, tal cual los publica fiestassanlorenzo.es</p>
    ${PRELAURENTIS_2026.map(
      (p) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--verde-laurentino);font-weight:700">${p.fecha}</div>
        <h3 style="margin:4px 0 4px">${p.titulo}</h3>
        <div class="meta" style="margin-bottom:4px">${p.lugar}</div>
        ${p.texto ? `<div class="meta">${p.texto}</div>` : ''}
      </div>`
    ).join('')}
  `;
}

function vistaTriduo() {
  return `
    <div class="seccion-titulo">Solemne Triduo</div>
    <p class="seccion-subtitulo">Basílica de San Lorenzo, 7–9 de agosto · 19:30 h</p>
    ${SOLEMNE_TRIDUO_2026.map(
      (t) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:#6B4A8A;font-weight:700">${t.date} · ${t.time}</div>
        <h3 style="margin:4px 0 4px">${t.preacher}</h3>
        <div class="meta">${t.music}</div>
      </div>`
    ).join('')}
  `;
}

function vistaToros() {
  return `
    <div class="seccion-titulo">Feria Taurina de la Albahaca</div>
    <p class="seccion-subtitulo">${FERIA_TAURINA_2026.length} festejos, del 7 al 14 de agosto</p>
    ${FERIA_TAURINA_2026.map(
      (f) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:#8A2E2E;font-weight:700">${f.fecha}</div>
        <h3 style="margin:4px 0 4px">${f.festejo}</h3>
        <div class="meta" style="margin-bottom:4px"><strong>${f.ganaderia}</strong></div>
        <div class="meta">${f.cartel}</div>
      </div>`
    ).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Escenarios musicales</div>
    <p class="seccion-subtitulo">${ESCENARIOS_2026.length} escenarios, conciertos gratuitos</p>
    ${ESCENARIOS_2026.map(
      (e) => `
      <div class="card">
        <h3 style="margin:0 0 4px">${e.nombre}</h3>
        <div class="meta" style="margin-bottom:8px;color:#8a948b;font-size:0.78rem">${e.horario}</div>
        ${e.entradas
          .map(
            (en) => `
          <div style="margin-bottom:6px">
            <div class="hora" style="font-family:var(--font-mono);font-size:0.7rem;color:var(--verde-laurentino);font-weight:700">${en.fecha}</div>
            <div class="meta">${en.lineup}${en.extra ? ` <span style="color:#8a948b">· ${en.extra}</span>` : ''}</div>
          </div>`
          )
          .join('')}
      </div>`
    ).join('')}
  `;
}
