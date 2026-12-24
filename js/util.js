// Escapa texto que no hemos escrito nosotros en el propio código (lo que
// venga de Supabase, o de cualquier formulario futuro) antes de
// insertarlo con innerHTML. Sin esto, un nombre de peña o un título de
// acto con HTML/JS dentro se ejecutaría en el navegador de todo el que
// vea esa pantalla.
const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export function escapar(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ESCAPES[c]);
}

// Nombre y edad que se piden en la pantalla de bienvenida (ver
// screens/bienvenida.js), guardados en el propio móvil. Aquí solo la
// lectura, porque también la necesita el saludo de "Hoy".
export function obtenerPerfil() {
  try {
    return {
      nombre: localStorage.getItem('san-lorenzo:nombre') || '',
      edad: localStorage.getItem('san-lorenzo:edad') || '',
    };
  } catch {
    return { nombre: '', edad: '' };
  }
}
