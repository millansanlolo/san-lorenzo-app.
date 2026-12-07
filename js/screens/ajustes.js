import { icon } from '../icons.js';

const CLAVE = 'san-lorenzo:avisos';

function leerPreferencia() {
  try {
    return localStorage.getItem(CLAVE) !== 'no';
  } catch {
    return true;
  }
}

function guardarPreferencia(activo) {
  try {
    localStorage.setItem(CLAVE, activo ? 'si' : 'no');
  } catch {
    /* almacenamiento no disponible — se ignora */
  }
}

export async function render(root) {
  const activo = leerPreferencia();
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">Notificaciones</div>
    </div>
    <p class="subtitulo-pantalla">Todo queda en este móvil, sin cuenta</p>

    <button class="fila-enlace" id="toggle-avisos">
      <span class="icono-circulo">${icon('campana', { size: 18 })}</span>
      <span class="texto">
        <span class="nombre">Avisar antes de mis actos guardados</span>
        <span class="detalle">${activo ? 'Activado' : 'Desactivado'}</span>
      </span>
      <span class="chevron accion-lateral ${activo ? 'activa' : ''}" style="width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center">
        ${icon(activo ? 'estrella' : 'equis', { size: 14, relleno: activo })}
      </span>
    </button>

    <p class="aviso" style="margin-top:16px">
      Esto todavía no envía avisos reales — de momento solo guarda tu preferencia. Cuando la app tenga notificaciones, respetará lo que elijas aquí.
    </p>
  `;

  root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#hoy'; });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  root.querySelector('#toggle-avisos').addEventListener('click', () => {
    guardarPreferencia(!leerPreferencia());
    render(root);
  });
}
