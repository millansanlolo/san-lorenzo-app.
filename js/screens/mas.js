import { icon } from '../icons.js';
import { cabeceraHTML, conectarCabecera, titular } from '../encabezados.js';
import { escapar, obtenerPerfil } from '../util.js';

const ACCESOS = [
  { ruta: 'penas', icono: 'globo', nombre: 'Peñas', detalle: 'Quiénes son y qué organizan', color: '#1C8C7A' },
  { ruta: 'practica', icono: 'aparcamiento', nombre: 'Info práctica', detalle: 'Transporte, aseos, farmacias', color: '#2B6CB0' },
  { ruta: 'guia', icono: 'libro', nombre: 'Guía cultural', detalle: 'Para entender las tradiciones', color: '#B8862E' },
  { ruta: 'buscar', icono: 'lupa', nombre: 'Buscar', detalle: 'Actos, peñas y lugares', color: '#17211B' },
  { ruta: 'archivo2026', icono: 'calendario', nombre: 'Más de San Lorenzo', detalle: 'Prelaurentis, triduo, toros y escenarios', color: '#8A2E2E' },
];
// "Borrador 2027" (ruta registrada en app.js) no aparece en este menú —
// era el boceto ficticio de trabajo con el que arrancó el proyecto,
// visible solo entrando directamente a #borrador2027.

export async function render(root) {
  root.innerHTML = `
    ${cabeceraHTML({ eyebrow: 'San Lorenzo 2026', nombre: 'Más' })}
    ${titular('Todo lo demás,', 'a mano')}
    <p class="subtitulo-pantalla">Peñas, guía, buscador y todo lo demás</p>
    <div class="grid-mas" id="grid"></div>

    <div class="seccion-titulo">Ajustes</div>
    <button class="fila-enlace" id="ir-perfil">
      <span class="icono-circulo">${icon('gente', { size: 18 })}</span>
      <span class="texto"><span class="nombre">Tu perfil</span><span class="detalle">${escapar(obtenerPerfil().nombre) || 'Nombre y edad'}</span></span>
      <span class="chevron">${icon('chevron', { size: 18 })}</span>
    </button>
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
  root.querySelector('#ir-perfil').addEventListener('click', () => {
    location.hash = '#bienvenida';
  });
}
