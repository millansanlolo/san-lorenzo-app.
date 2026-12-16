import { fetchActos, fetchPenas } from '../data.js';
import { icon } from '../icons.js';
import { categoria2026 as categoria } from '../categorias-2026.js';
import { arteSVG } from '../arte.js';
import { PRELAURENTIS_2026, FERIA_TAURINA_2026, sinAcentos } from '../data-2026.js';
import { escapar } from '../util.js';

// Búsqueda sin distinguir acentos — con tanto texto real ("chilindrón",
// "pañoleta", "cofradía"...) es fácil escribir sin tilde y no encontrar
// nada si la comparación fuera literal.
function normaliza(s) {
  return sinAcentos(s || '').toLowerCase();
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
      <input type="search" id="q" placeholder="Actos, peñas, lugares…" autofocus />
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
    const prelaurentisMatch = PRELAURENTIS_2026.filter(
      (p) => normaliza(p.titulo).includes(q) || normaliza(p.texto).includes(q) || normaliza(p.lugar).includes(q)
    );
    const taurinaMatch = FERIA_TAURINA_2026.filter(
      (f) => normaliza(f.festejo).includes(q) || normaliza(f.ganaderia).includes(q) || normaliza(f.cartel).includes(q)
    );
    const nMas = prelaurentisMatch.length + taurinaMatch.length;

    if (!actosMatch.length && !penasMatch.length && !nMas) {
      resultados.innerHTML = `<p class="estado-vacio">Sin resultados para "${escapar(input.value)}".</p>`;
      return;
    }

    resultados.innerHTML = `
      ${actosMatch.length ? `<div class="seccion-titulo" style="font-size:0.95rem">Actos</div>${actosMatch.map(filaActo).join('')}` : ''}
      ${penasMatch.length ? `<div class="seccion-titulo" style="font-size:0.95rem;margin-top:14px">Peñas</div>${penasMatch.map(filaPena).join('')}` : ''}
      ${
        nMas
          ? `<div class="seccion-titulo" style="font-size:0.95rem;margin-top:14px">Más de San Lorenzo</div>
             <p class="seccion-subtitulo">Prelaurentis y feria taurina — el día a día ya sale arriba, en "Actos"</p>
             ${prelaurentisMatch.map(filaPrelaurentis2026).join('')}
             ${taurinaMatch.map(filaTaurina2026).join('')}`
          : ''
      }
    `;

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
        <h3>${escapar(a.title)}</h3>
        <div class="meta">${a.location ? `<span>${escapar(a.location)}</span>` : ''}</div>
      </div>
    </div>`;
}

function filaPena(p) {
  return `
    <div class="card">
      <h3>${escapar(p.name)}</h3>
      <div class="meta">${escapar(p.description)}</div>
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
