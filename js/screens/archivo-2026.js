import { icon } from '../icons.js';
import { categoria2026 } from '../categorias-2026.js';
import { arteSVG } from '../arte.js';
import { PRELAURENTIS_2026, FERIA_TAURINA_2026, ESCENARIOS_2026, DIAS_2026 } from '../data-2026.js';

const LETRAS = { '09': 'L', '10': 'M', '11': 'X', '12': 'J', '13': 'V', '14': 'S', '15': 'D' };

let modo = 'dias'; // 'dias' | 'prelaurentis' | 'toros'
let diaActivo = '09';

// Permite que otra pantalla (el buscador) deje el archivo listo en un día
// concreto antes de navegar aquí, en vez de abrir siempre en "09".
export function irADia(fecha) {
  modo = 'dias';
  diaActivo = fecha;
}

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">San Lorenzo 2026</div>
    </div>
    <div class="aviso">
      Archivo histórico de la edición ya celebrada (fuente no oficial). Artistas, toreros, ganaderías y horarios son de <strong>2026</strong> — ninguno de estos datos es el programa real de 2027. Está aquí para ver la app llena de contenido real.
    </div>

    <div class="dias-semana" id="modos" style="margin-bottom:14px">
      <button data-modo="dias" class="${modo === 'dias' ? 'active' : ''}">Día a día</button>
      <button data-modo="prelaurentis" class="${modo === 'prelaurentis' ? 'active' : ''}">Antes (Prelaurentis)</button>
      <button data-modo="toros" class="${modo === 'toros' ? 'active' : ''}">Toros y escenarios</button>
    </div>

    <div id="cuerpo"></div>
  `;

  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  root.querySelectorAll('#modos [data-modo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      modo = btn.dataset.modo;
      render(root);
    });
  });

  const cuerpo = root.querySelector('#cuerpo');
  if (modo === 'dias') cuerpo.innerHTML = vistaDias();
  else if (modo === 'prelaurentis') cuerpo.innerHTML = vistaPrelaurentis();
  else cuerpo.innerHTML = vistaToros();

  if (modo === 'dias') {
    const tira = document.createElement('div');
    tira.className = 'dias-semana';
    tira.style.marginBottom = '14px';
    Object.keys(LETRAS).forEach((d) => {
      const btn = document.createElement('button');
      btn.textContent = LETRAS[d];
      btn.className = d === diaActivo ? 'active' : '';
      btn.addEventListener('click', () => {
        diaActivo = d;
        render(root);
      });
      tira.appendChild(btn);
    });
    cuerpo.prepend(tira);
  }
}

function vistaDias() {
  const dia = DIAS_2026.find((d) => d.fecha === diaActivo);
  if (!dia) return '';
  return `
    <div class="seccion-titulo">${dia.fecha} de agosto de 2026</div>
    <p class="seccion-subtitulo">${dia.titulo} · ${dia.subtitulo}</p>
    ${[...dia.hitos].sort((a, b) => a.orden - b.orden).map(filaHito).join('')}
  `;
}

function filaHito(hito) {
  const cat = categoria2026(hito.categoria);
  return `
    <div class="fila-acto">
      <div class="icono-cat">${arteSVG(hito.categoria, cat.color, 64)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${hito.hora} · ${cat.nombre}</div>
        <h3 style="white-space:normal">${hito.texto}</h3>
        <div class="meta" style="white-space:normal">
          ${hito.estado === 'suspendido' ? `<span class="badge suspendido">suspendido</span>` : ''}
          <span>${hito.lugar}</span>
        </div>
      </div>
    </div>
  `;
}

function vistaPrelaurentis() {
  return `
    <div class="seccion-titulo">Prelaurentis y Pórtico Laurentino</div>
    <p class="seccion-subtitulo">24 de julio – 8 de agosto de 2026 · actos previos institucionales, peñistas, folclóricos y taurinos</p>
    ${PRELAURENTIS_2026.map(
      (p) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--verde-laurentino);font-weight:700">${p.fecha}</div>
        <h3 style="margin:4px 0 4px">${p.titulo}</h3>
        <div class="meta" style="margin-bottom:4px">${p.lugar}</div>
        <div class="meta">${p.texto}</div>
      </div>`
    ).join('')}
  `;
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

    <div class="seccion-titulo" style="margin-top:22px">Escenarios musicales</div>
    <p class="seccion-subtitulo">6 escenarios oficiales, conciertos gratuitos</p>
    ${ESCENARIOS_2026.map(
      (e) => `
      <div class="card">
        <h3 style="margin:0 0 4px">${e.nombre}</h3>
        <div class="meta" style="margin-bottom:6px;color:#8a948b;font-size:0.78rem">${e.horario}</div>
        <div class="meta">${e.dias}</div>
      </div>`
    ).join('')}
  `;
}
