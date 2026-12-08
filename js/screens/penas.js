import { fetchPenas } from '../data.js';
import { icon } from '../icons.js';
import { skeletonTarjetas } from '../skeleton.js';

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
    .map(
      (p) => `
      <div class="card">
        <h3>${p.name}</h3>
        <div class="meta">${p.description}</div>
        <div class="meta" style="margin-top:8px;font-size:0.76rem;color:#8a948b">${p.fundada ? `Fundada en ${p.fundada} · ` : ''}${p.sede || ''}</div>
      </div>`
    )
    .join('');
}
