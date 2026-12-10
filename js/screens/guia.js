import { icon } from '../icons.js';
import { GUIA_GENERAL_2026 } from '../fuente-2026.js';

// Contenido editorial — símbolos, folclore y ritos que no cambian de un
// año a otro, así que no está ligado a 2026 ni a 2027 (viene del bloque
// "atemporal" del paquete de datos de San Lorenzo, ver fuente-2026.js).
// Dos fichas llevan una imagen propia (ver san-lorenzo-huesca-data/).
const IMAGEN_POR_TITULO = [
  { contiene: 'Danzantes', src: 'images/tradicion-danzantes.jpg', alt: 'Los Danzantes de Huesca bailando frente a una iglesia' },
  { contiene: 'chilindrón', src: 'images/gastronomia-chilindron.jpg', alt: 'Cazuela de pollo al chilindrón con albahaca fresca' },
];

function imagenPara(titulo) {
  const m = IMAGEN_POR_TITULO.find((i) => titulo.includes(i.contiene));
  return m ? `<img src="${m.src}" alt="${m.alt}" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:var(--r-sm);margin-bottom:10px" />` : '';
}

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">Guía cultural</div>
    </div>
    <p class="subtitulo-pantalla">Para entender San Lorenzo, no para ver horarios</p>

    ${GUIA_GENERAL_2026.traditions
      .map(
        (f) => `
      <div class="card">
        ${imagenPara(f.title)}
        <div class="hora" style="font-family:var(--font-mono);font-size:0.68rem;color:var(--verde-laurentino);font-weight:700;text-transform:uppercase;letter-spacing:.02em">${f.category}</div>
        <h3 style="margin:4px 0 6px">${f.title}</h3>
        <div class="meta" style="margin-bottom:6px">${f.summary}</div>
        <div class="meta" style="font-style:italic;color:#8a948b">${f.culturalNote}</div>
      </div>`
      )
      .join('')}

    <div class="seccion-titulo" style="margin-top:22px">Un día de fiestas, hora a hora</div>
    <p class="seccion-subtitulo">Cómo se vive realmente una jornada laurentina, de madrugada a madrugada</p>
    ${GUIA_GENERAL_2026.dailyChronology
      .map(
        (d) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--verde-laurentino);font-weight:700">${d.timeRange}</div>
        <h3 style="margin:4px 0 4px">${d.phase}</h3>
        <div class="meta" style="margin-bottom:4px">${d.places}</div>
        <div class="meta">${d.atmosphere}</div>
      </div>`
      )
      .join('')}
  `;
  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';
}
