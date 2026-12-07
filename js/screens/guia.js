import { icon } from '../icons.js';

// Contenido editorial breve, basado en la investigación del documento de
// proyecto — explica tradiciones a quien no las conoce, sin convertirlas
// en espectáculo. Ampliar aquí a medida que haya más fichas.
const FICHAS = [
  {
    titulo: 'La pañoleta y el inicio',
    texto:
      'A las 9:00 del día 9 se coloca la pañoleta verde (albahaca) a la imagen del santo; a las 12:00 se lee el pregón y se lanza el cohete de inicio. Desde ahí la ciudad viste de blanco y verde toda la semana.',
  },
  {
    titulo: 'Las peñas',
    texto:
      'Seis peñas históricas (Alegría Laurentina, Zoiti, La Parrilla, Los Que Faltaban, Los 30, 10 d\'Agosto) organizan almuerzos, charangas y vermús, y se turnan en los actos oficiales. Son el tejido social real de la fiesta.',
  },
  {
    titulo: 'Toros y recortadores',
    texto:
      'Huesca no tiene encierros callejeros. La actividad taurina (suelta de vaquillas, recortadores, corridas) ocurre dentro de la plaza de toros.',
  },
  {
    titulo: 'Danzantes y Gigantes',
    texto:
      'Los Danzantes de Huesca bailan paloteados el día grande (10 de agosto). La Comparsa de Gigantes, Cabezudos y Caballicos recorre los barrios a diario.',
  },
  {
    titulo: 'Despedida al Santo',
    texto:
      'El día 15, cierre emocional de las fiestas: pañoletas en alto y canto colectivo al despedir al Santo.',
  },
];

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">Guía cultural</div>
    </div>
    <p class="subtitulo-pantalla">Para entender San Lorenzo, no para ver horarios</p>
    ${FICHAS.map((f) => `<div class="card"><h3>${f.titulo}</h3><div class="meta"><span>${f.texto}</span></div></div>`).join('')}
  `;
  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';
}
