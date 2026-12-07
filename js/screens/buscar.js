import { fetchActos, fetchPenas } from '../data.js';
import { icon } from '../icons.js';
import { categoria } from '../categorias.js';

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
    const q = input.value.trim().toLowerCase();
    if (!q) {
      resultados.innerHTML = `<p class="estado-vacio">Escribe para buscar en el programa y las peñas.</p>`;
      return;
    }
    const actosMatch = actos.filter(
      (a) => a.title.toLowerCase().includes(q) || (a.location || '').toLowerCase().includes(q)
    );
    const penasMatch = penas.filter((p) => p.name.toLowerCase().includes(q));

    if (!actosMatch.length && !penasMatch.length) {
      resultados.innerHTML = `<p class="estado-vacio">Sin resultados para "${input.value}".</p>`;
      return;
    }

    resultados.innerHTML = `
      ${actosMatch.length ? `<div class="seccion-titulo" style="font-size:0.95rem">Actos</div>${actosMatch.map(filaActo).join('')}` : ''}
      ${penasMatch.length ? `<div class="seccion-titulo" style="font-size:0.95rem;margin-top:14px">Peñas</div>${penasMatch.map(filaPena).join('')}` : ''}
    `;
  });
}

function filaActo(a) {
  const hora = new Date(a.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const dia = new Date(a.start_time).toLocaleDateString('es-ES', { day: '2-digit', month: 'short' });
  const cat = categoria(a.categoria);
  return `
    <div class="fila-acto" style="--cat-color:${cat.color}">
      <div class="icono-cat">${icon(cat.icono, { size: 20 })}</div>
      <div class="cuerpo">
        <div class="hora">${dia} · ${hora}</div>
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
