import { fetchActos, fetchPenas } from '../data.js';
import { icon } from '../icons.js';
import { categoria } from '../categorias.js';
import { categoria2026 } from '../categorias-2026.js';
import { arteSVG } from '../arte.js';
import { PRELAURENTIS_2026, FERIA_TAURINA_2026, DIAS_2026 } from '../data-2026.js';
import { irADia } from './archivo-2026.js';

// Aplana el archivo de 2026 en una sola lista para poder buscar en él a la
// vez que en el programa de 2027 — sin mezclarlos: se muestran en su
// propia sección, con aviso de que son datos de la edición ya celebrada.
const HITOS_2026 = DIAS_2026.flatMap((dia) =>
  dia.hitos.map((hito) => ({ ...hito, fecha: dia.fecha }))
);

// Búsqueda sin distinguir acentos — con tanto texto real ("chilindrón",
// "pañoleta", "cofradía"...) es fácil escribir sin tilde y no encontrar
// nada si la comparación fuera literal.
function normaliza(s) {
  return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function encabezado(titulo) {
  return `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">${titulo}</div>
    </div>`;
}

export async function render(root) {
  root.innerHTML = `
    ${encabezado('Buscar')}
    <div class="buscador">
      ${icon('lupa', { size: 18 })}
      <input type="search" id="q" placeholder="Actos, peñas, lugares… también en el archivo de 2026" autofocus />
    </div>
    <div id="resultados"><p class="estado-vacio">Escribe para buscar en el programa y las peñas.</p></div>
  `;

  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  const [actos, penas] = await Promise.all([fetchActos(), fetchPenas()]);
  const input = root.querySelector('#q');
  const resultados = root.querySelector('#resultados');

  input.addEventListener('input', () => {
    const q = normaliza(input.value.trim());
    if (!q) {
      resultados.innerHTML = `<p class="estado-vacio">Escribe para buscar en el programa y las peñas.</p>`;
      return;
    }
    const actosMatch = actos.filter(
      (a) =>
        normaliza(a.title).includes(q) ||
        normaliza(a.location).includes(q) ||
        normaliza(categoria(a.categoria).nombre).includes(q)
    );
    const penasMatch = penas.filter((p) => normaliza(p.name).includes(q));
    const hitosMatch = HITOS_2026.filter(
      (hi) =>
        normaliza(hi.texto).includes(q) ||
        normaliza(hi.lugar).includes(q) ||
        normaliza(categoria2026(hi.categoria).nombre).includes(q)
    );
    const prelaurentisMatch = PRELAURENTIS_2026.filter(
      (p) => normaliza(p.titulo).includes(q) || normaliza(p.texto).includes(q) || normaliza(p.lugar).includes(q)
    );
    const taurinaMatch = FERIA_TAURINA_2026.filter(
      (f) => normaliza(f.festejo).includes(q) || normaliza(f.ganaderia).includes(q) || normaliza(f.cartel).includes(q)
    );
    const n2026 = hitosMatch.length + prelaurentisMatch.length + taurinaMatch.length;

    if (!actosMatch.length && !penasMatch.length && !n2026) {
      resultados.innerHTML = `<p class="estado-vacio">Sin resultados para "${input.value}".</p>`;
      return;
    }

    resultados.innerHTML = `
      ${actosMatch.length ? `<div class="seccion-titulo" style="font-size:0.95rem">Actos (2027)</div>${actosMatch.map(filaActo).join('')}` : ''}
      ${penasMatch.length ? `<div class="seccion-titulo" style="font-size:0.95rem;margin-top:14px">Peñas</div>${penasMatch.map(filaPena).join('')}` : ''}
      ${
        n2026
          ? `<div class="seccion-titulo" style="font-size:0.95rem;margin-top:14px">Archivo 2026</div>
             <p class="seccion-subtitulo">Edición ya celebrada, no es el programa de 2027</p>
             ${hitosMatch.map(filaHito2026).join('')}
             ${prelaurentisMatch.map(filaPrelaurentis2026).join('')}
             ${taurinaMatch.map(filaTaurina2026).join('')}`
          : ''
      }
    `;

    resultados.querySelectorAll('[data-ir-dia]').forEach((el) => {
      el.addEventListener('click', () => {
        irADia(el.dataset.irDia);
        location.hash = '#archivo2026';
      });
    });
    resultados.querySelectorAll('[data-ir-archivo]').forEach((el) => {
      el.addEventListener('click', () => {
        location.hash = '#archivo2026';
      });
    });
  });
}

function filaActo(a) {
  const hora = new Date(a.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const dia = new Date(a.start_time).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
  const cat = categoria(a.categoria);
  return `
    <div class="fila-acto">
      <div class="icono-cat">${arteSVG(a.categoria, cat.color, 64)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${dia} · ${hora}</div>
        <h3>${a.title}</h3>
        <div class="meta">${a.location ? `<span>${a.location}</span>` : ''}</div>
      </div>
    </div>`;
}

function filaPena(p) {
  return `
    <div class="card">
      <h3>${p.name}</h3>
      <div class="meta">${p.description}</div>
    </div>`;
}

function filaHito2026(hi) {
  const cat = categoria2026(hi.categoria);
  return `
    <div class="fila-acto" style="cursor:pointer" data-ir-dia="${hi.fecha}">
      <div class="icono-cat">${arteSVG(hi.categoria, cat.color, 64)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${hi.fecha} ago · ${hi.hora} · ${cat.nombre}</div>
        <h3 style="white-space:normal">${hi.texto}</h3>
        <div class="meta" style="white-space:normal">
          ${hi.estado === 'suspendido' ? `<span class="badge suspendido">suspendido</span>` : ''}
          <span>${hi.lugar}</span>
        </div>
      </div>
    </div>`;
}

function filaPrelaurentis2026(p) {
  return `
    <div class="card" style="cursor:pointer" data-ir-archivo>
      <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--verde-laurentino);font-weight:700">${p.fecha}</div>
      <h3 style="margin:4px 0 4px">${p.titulo}</h3>
      <div class="meta">${p.lugar}</div>
    </div>`;
}

function filaTaurina2026(f) {
  return `
    <div class="card" style="cursor:pointer" data-ir-archivo>
      <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:#8A2E2E;font-weight:700">${f.fecha}</div>
      <h3 style="margin:4px 0 4px">${f.festejo}</h3>
      <div class="meta"><strong>${f.ganaderia}</strong> · ${f.cartel}</div>
    </div>`;
}
