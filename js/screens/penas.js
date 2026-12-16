import { fetchPenas } from '../data.js';
import { icon } from '../icons.js';
import { skeletonTarjetas } from '../skeleton.js';
import { GUIA_GENERAL_2026 } from '../fuente-2026.js';
import { escapar } from '../util.js';

// Las 6 peñas recreativas oficiales tienen ficha ampliada (identidad y rol
// real en la fiesta, año tras año) en el bloque atemporal del paquete de
// datos — se cruza con la lista de peñas de la propia app por nombre.
// El paquete de datos nombra algunas peñas con el prefijo "Peña" (p. ej.
// "Peña Zoiti") y la app, sin él ("Zoiti") — se normaliza para cruzarlas.
const sinPrefijo = (s) => s.replace(/^Pe[ñn]a\s+/i, '').trim();
const PERFIL_POR_NOMBRE = Object.fromEntries(GUIA_GENERAL_2026.penasRecreativas.map((p) => [sinPrefijo(p.name), p]));

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">Peñas</div>
    </div>
    <p class="subtitulo-pantalla">El tejido social real de la fiesta</p>
    <div id="lista">${skeletonTarjetas(4)}</div>
  `;
  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  const penas = await fetchPenas();
  root.querySelector('#lista').innerHTML = penas
    .map((p) => {
      const perfil = PERFIL_POR_NOMBRE[sinPrefijo(p.name)];
      return `
      <div class="card">
        <h3>${escapar(p.name)}</h3>
        ${perfil ? `<div class="hora" style="font-family:var(--font-mono);font-size:0.68rem;color:#1C8C7A;font-weight:700;text-transform:uppercase;margin-bottom:4px">${perfil.identity}</div>` : ''}
        <div class="meta">${perfil ? perfil.roleInFestival : escapar(p.description)}</div>
        ${perfil ? `<div class="meta" style="margin-top:6px">${perfil.usualArea}</div>` : ''}
        <div class="meta" style="margin-top:8px;font-size:0.76rem;color:#8a948b">${p.fundada ? `Fundada en ${escapar(p.fundada)} · ` : ''}${escapar(p.sede || '')}</div>
      </div>`;
    })
    .join('');
}
