import { icon } from '../icons.js';

const ACCESOS = [
  { ruta: 'penas', icono: 'globo', nombre: 'Peñas', detalle: 'Quiénes son y qué organizan' },
  { ruta: 'practica', icono: 'aparcamiento', nombre: 'Info práctica', detalle: 'Transporte, aseos, farmacias' },
  { ruta: 'guia', icono: 'libro', nombre: 'Guía cultural', detalle: 'Para entender las tradiciones' },
  { ruta: 'buscar', icono: 'lupa', nombre: 'Buscar', detalle: 'Actos, peñas y lugares' },
  { ruta: 'archivo2026', icono: 'calendario', nombre: 'San Lorenzo 2026', detalle: 'Archivo histórico, 88 hitos reales' },
];

export async function render(root) {
  root.innerHTML = `
    <div class="titulo-pantalla">Más</div>
    <p class="subtitulo-pantalla">Todo lo demás sobre San Lorenzo 2027</p>
    <div class="grid-mas" id="grid"></div>

    <div class="seccion-titulo">Ajustes</div>
    <button class="fila-enlace" id="ir-ajustes">
      <span class="icono-circulo">${icon('campana', { size: 18 })}</span>
      <span class="texto"><span class="nombre">Notificaciones</span><span class="detalle">Avisos de actos guardados</span></span>
      <span class="chevron">${icon('chevron', { size: 18 })}</span>
    </button>
  `;

  const grid = root.querySelector('#grid');
  grid.innerHTML = ACCESOS.map(
    (a) => `
    <button class="acceso-mas" data-ruta="${a.ruta}">
      <span class="icono-circulo">${icon(a.icono, { size: 19 })}</span>
      <span class="nombre">${a.nombre}</span>
      <span class="detalle">${a.detalle}</span>
    </button>`
  ).join('');

  grid.querySelectorAll('[data-ruta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      location.hash = `#${btn.dataset.ruta}`;
    });
  });

  root.querySelector('#ir-ajustes').addEventListener('click', () => {
    location.hash = '#ajustes';
  });
}
