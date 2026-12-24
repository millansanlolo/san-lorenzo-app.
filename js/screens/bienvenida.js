import { icon } from '../icons.js';
import { titular } from '../encabezados.js';
import { escapar, obtenerPerfil } from '../util.js';

// La primera vez que se abre la app no hay perfil guardado, así que esta
// pantalla se fuerza antes que cualquier otra (ver app.js). Si ya hay
// nombre guardado, la misma pantalla sirve para editarlo — se llega desde
// "Más" → "Tu perfil".
function guardarPerfil(nombre, edad) {
  try {
    localStorage.setItem('san-lorenzo:nombre', nombre);
    localStorage.setItem('san-lorenzo:edad', edad);
  } catch {
    /* almacenamiento no disponible (modo privado, etc.) — se ignora */
  }
}

export async function render(root) {
  const actual = obtenerPerfil();
  const editando = !!actual.nombre;

  root.innerHTML = `
    ${
      editando
        ? `<div class="encabezado-pantalla">
            <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
            <div class="titulo-pantalla" style="margin:0">Tu perfil</div>
          </div>`
        : ''
    }
    <div style="padding:${editando ? '4px 0 20px' : '52px 0 24px'}">
      ${editando ? '<p class="subtitulo-pantalla">Tu nombre y tu edad</p>' : titular('¡Bienvenido', 'a San Lorenzo', '!')}
      ${editando ? '' : '<p class="subtitulo-pantalla">¿Cómo te llamas y cuántos años tienes?</p>'}
    </div>
    <form id="form-perfil">
      <label for="campo-nombre" style="display:block;font-size:0.8rem;color:var(--gris-texto);margin:0 2px 6px">Tu nombre</label>
      <div class="buscador"><input type="text" id="campo-nombre" placeholder="Por ejemplo, Marta" value="${escapar(actual.nombre)}" maxlength="40" required /></div>
      <label for="campo-edad" style="display:block;font-size:0.8rem;color:var(--gris-texto);margin:16px 2px 6px">Tu edad</label>
      <div class="buscador"><input type="number" id="campo-edad" inputmode="numeric" placeholder="Por ejemplo, 28" value="${escapar(actual.edad)}" min="1" max="120" required /></div>
      <button type="submit" class="btn-primario">${editando ? 'Guardar cambios' : 'Empezar'}</button>
    </form>
  `;

  if (editando) {
    root.querySelector('#btn-volver').addEventListener('click', () => { location.hash = '#mas'; });
    root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';
  }

  root.querySelector('#form-perfil').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const nombre = root.querySelector('#campo-nombre').value.trim();
    const edad = root.querySelector('#campo-edad').value.trim();
    if (!nombre || !edad) return;
    guardarPerfil(nombre, edad);
    location.hash = editando ? '#mas' : '#hoy';
  });
}
