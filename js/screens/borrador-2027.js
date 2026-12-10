// Boceto ficticio de 2027 — es el programa de muestra con el que arrancó
// el proyecto, antes de tener el programa real de 2026. Ya no es la
// pantalla principal (Hoy/Semana/Mapa/Guardado ahora muestran 2026, ver
// README), pero se conserva aquí, intacto, como referencia de trabajo
// para cuando toque adaptarlo al programa real de 2027.
import { icon } from '../icons.js';
import { categoria } from '../categorias.js';
import { arteSVG } from '../arte.js';
import { ACTOS_DEMO } from '../sample-data.js';

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">Borrador 2027</div>
    </div>
    <div class="aviso">
      Esto es el boceto ficticio (40 actos de muestra) con el que se construyó la app antes de tener el programa real de 2026. Ningún dato de aquí es real ni confirmado — queda como referencia de trabajo para ir adaptando la fiesta a 2027, ahora que Hoy y Semana muestran la edición real de 2026.
    </div>
    <div id="dias-borrador"></div>
  `;

  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  const porDia = new Map();
  [...ACTOS_DEMO]
    .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    .forEach((a) => {
      const dia = a.start_time.slice(8, 10);
      if (!porDia.has(dia)) porDia.set(dia, []);
      porDia.get(dia).push(a);
    });

  const cont = root.querySelector('#dias-borrador');
  cont.innerHTML = [...porDia.entries()]
    .map(
      ([dia, actos]) => `
      <div class="seccion-titulo" style="margin-top:18px">${dia} de agosto de 2027</div>
      ${actos.map(filaActo).join('')}
    `
    )
    .join('');
}

function filaActo(acto) {
  const hora = new Date(acto.start_time).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  const cat = categoria(acto.categoria);
  return `
    <div class="fila-acto">
      <div class="icono-cat">${arteSVG(acto.categoria, cat.color, 64)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${hora} · ${cat.nombre}</div>
        <h3>${acto.title}</h3>
        <div class="meta">${acto.location ? `<span>${acto.location}</span>` : ''}</div>
      </div>
    </div>
  `;
}
