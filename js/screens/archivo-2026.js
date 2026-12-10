import { icon } from '../icons.js';
import {
  PRELAURENTIS_2026,
  PRELAURENTIS_PILARES_2026,
  DEPORTES_PRELAURENTIS_2026,
  FERIA_TAURINA_2026,
  ESCENARIOS_2026,
  MAIRALESAS_BARRIOS_2026,
  MAIRALESAS_PENAS_2026,
  SOLEMNE_TRIDUO_2026,
  HIGHLIGHTS_2026,
  TROFEOS_DEPORTES_2026,
  CULTURA_SERVICIOS_2026,
} from '../data-2026.js';

const MODOS = [
  { id: 'prelaurentis', etiqueta: 'Antes (Prelaurentis)' },
  { id: 'mairalesas', etiqueta: 'Mairalesas y Triduo' },
  { id: 'toros', etiqueta: 'Toros y escenarios' },
  { id: 'mas', etiqueta: 'Cifras y servicios' },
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
      Más sobre la edición 2026 (fuente: paquete de datos propio en Google AI Studio y programa oficial). El día a día ya lo tienes en <strong>Hoy</strong> y <strong>Semana</strong> — aquí está el resto: Prelaurentis, mairalesas y triduo, toros y escenarios, y cifras y servicios.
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
  else if (modo === 'mairalesas') cuerpo.innerHTML = vistaMairalesas();
  else if (modo === 'toros') cuerpo.innerHTML = vistaToros();
  else cuerpo.innerHTML = vistaMas();
}

function vistaPrelaurentis() {
  return `
    <div class="seccion-titulo">Pilares del Prelaurentis</div>
    <p class="seccion-subtitulo">Cuatro antesalas distintas antes del Chupinazo del 9 de agosto</p>
    ${PRELAURENTIS_PILARES_2026.map(
      (p) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--verde-laurentino);font-weight:700;text-transform:uppercase">${p.label} · ${p.period}</div>
        <h3 style="margin:4px 0 4px">${p.title}</h3>
        <div class="meta">${p.detail}</div>
      </div>`
    ).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Cronología (24 jun – 8 ago)</div>
    <p class="seccion-subtitulo">15 hitos previos: institucionales, gastronómicos, deportivos y taurinos</p>
    ${PRELAURENTIS_2026.map(
      (p) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--verde-laurentino);font-weight:700">${p.fecha}</div>
        <h3 style="margin:4px 0 4px">${p.titulo}</h3>
        <div class="meta" style="margin-bottom:4px">${p.lugar}</div>
        <div class="meta">${p.texto}</div>
      </div>`
    ).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Deporte en el Pórtico Laurentino</div>
    ${DEPORTES_PRELAURENTIS_2026.map(
      (d) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.72rem;color:#2B6CB0;font-weight:700;text-transform:uppercase">${d.discipline}</div>
        <h3 style="margin:4px 0 4px">${d.tournament}</h3>
        <div class="meta" style="margin-bottom:4px">${d.dateAndVenue}</div>
        <div class="meta">${d.summary}</div>
      </div>`
    ).join('')}
  `;
}

function vistaMairalesas() {
  return `
    <div class="seccion-titulo">Mairalesas y mainates de los barrios</div>
    <p class="seccion-subtitulo">Representantes de los 8 barrios urbanos y rurales de Huesca</p>
    ${MAIRALESAS_BARRIOS_2026.map(tarjetaMairalesa).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Mairalesas de las peñas</div>
    <p class="seccion-subtitulo">Representantes de las 6 peñas recreativas oscenses</p>
    ${MAIRALESAS_PENAS_2026.map(tarjetaMairalesa).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Solemne Triduo</div>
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

function tarjetaMairalesa(m) {
  return `
    <div class="card">
      <h3 style="margin:0 0 6px">${m.entity}</h3>
      <div class="meta" style="margin-bottom:3px"><strong>Mairalesa:</strong> ${m.mayor}</div>
      <div class="meta">${m.infantil ? `<strong>Infantil:</strong> ${m.infantil}` : ''}</div>
      ${m.note ? `<div class="meta" style="margin-top:4px;font-style:italic">${m.note}</div>` : ''}
    </div>`;
}

function vistaToros() {
  return `
    <div class="seccion-titulo">Feria Taurina de la Albahaca</div>
    <p class="seccion-subtitulo">8 festejos de abono y previa, más vaquillas matinales del 11 al 15 a las 08:00 h</p>
    ${FERIA_TAURINA_2026.map(
      (f) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:#8A2E2E;font-weight:700">${f.fecha}</div>
        <h3 style="margin:4px 0 4px">${f.festejo}</h3>
        <div class="meta" style="margin-bottom:4px"><strong>${f.ganaderia}</strong></div>
        <div class="meta">${f.cartel}</div>
      </div>`
    ).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Trofeos y deportes</div>
    ${TROFEOS_DEPORTES_2026.map(
      (t) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.72rem;color:#8A2E2E;font-weight:700;text-transform:uppercase">${t.category}</div>
        <h3 style="margin:4px 0 4px">${t.title}</h3>
        <div class="meta" style="margin-bottom:4px">${t.dateAndPlace}</div>
        <div class="meta">${t.detail}</div>
      </div>`
    ).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Escenarios musicales</div>
    <p class="seccion-subtitulo">6 escenarios oficiales, conciertos gratuitos</p>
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

function vistaMas() {
  return `
    <div class="seccion-titulo">Cifras y efemérides de 2026</div>
    ${HIGHLIGHTS_2026.map(
      (h) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.72rem;color:var(--verde-laurentino);font-weight:700;text-transform:uppercase">${h.label}</div>
        <h3 style="margin:4px 0 4px">${h.value}</h3>
        <div class="meta">${h.detail}</div>
      </div>`
    ).join('')}

    <div class="seccion-titulo" style="margin-top:22px">Cultura y servicios</div>
    ${CULTURA_SERVICIOS_2026.map(
      (c) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.72rem;color:#5c6a5e;font-weight:700;text-transform:uppercase">${c.category}</div>
        <h3 style="margin:4px 0 4px">${c.title}</h3>
        <div class="meta" style="margin-bottom:4px">${c.dateAndPlace}</div>
        <div class="meta">${c.detail}</div>
      </div>`
    ).join('')}
  `;
}
