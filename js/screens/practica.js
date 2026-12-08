import { fetchPractica } from '../data.js';
import { icon } from '../icons.js';
import { skeletonEnlaces } from '../skeleton.js';

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">Información práctica</div>
    </div>
    <p class="subtitulo-pantalla">Para moverte bien por las fiestas</p>
    <div id="lista">${skeletonEnlaces(5)}</div>
  `;
  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  const fichas = await fetchPractica();
  root.querySelector('#lista').innerHTML = fichas
    .map(
      (f) => `
      <div class="fila-enlace" style="cursor:default">
        <span class="icono-circulo">${icon(f.icono, { size: 18 })}</span>
        <span class="texto"><span class="nombre">${f.titulo}</span><span class="detalle">${f.texto}</span></span>
      </div>`
    )
    .join('');
}
