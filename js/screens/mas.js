import { icon } from '../icons.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';

const ACCESOS = [
  { ruta: 'penas', icono: 'globo', nombre: 'Peñas', detalle: 'Quiénes son y qué organizan', color: '#1C8C7A' },
  { ruta: 'practica', icono: 'aparcamiento', nombre: 'Info práctica', detalle: 'Transporte, aseos, farmacias', color: '#2B6CB0' },
  { ruta: 'guia', icono: 'libro', nombre: 'Guía cultural', detalle: 'Para entender las tradiciones', color: '#B8862E' },
  { ruta: 'buscar', icono: 'lupa', nombre: 'Buscar', detalle: 'Actos, peñas y lugares', color: '#17211B' },
  { ruta: 'archivo2026', icono: 'calendario', nombre: 'San Lorenzo 2026', detalle: 'Archivo histórico, 88 hitos reales', color: '#8A2E2E' },
];

export async function render(root) {
  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2027', nombre: 'Más' })}
    ${titular('Todo lo demás,', 'a mano')}
    <p class="subtitulo-pantalla">Todo lo demás sobre San Lorenzo 2027</p>
    <div class="grid-mas" id="grid"></div>

    <div class="seccion-titulo">Ajustes</div>
    <button class="fila-enlace" id="ir-ajustes">
      <span class="icono-circulo">${icon('campana', { size: 18 })}</span>
      <span class="texto"><span class="nombre">Notificaciones</span><span class="detalle">Avisos de actos guardados</span></span>
      <span class="chevron">${icon('chevron', { size: 18 })}</span>
    </button>
  `;
  conectarCabecera(root);

  const grid = root.querySelector('#grid');
  grid.innerHTML = ACCESOS.map(
    (a) => `
    <button class="acceso-mas" data-ruta="${a.ruta}">
      <span class="icono-circulo" style="background:${a.color}">${icon(a.icono, { size: 19 })}</span>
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
