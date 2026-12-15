// Aplana el programa real de 2026 (js/data-2026.js) a la misma "forma" de
// acto que ya esperaban las pantallas (Hoy, Semana, Mapa, Guardado,
// Buscar): { id, title, categoria, start_time, location, estado }. Así no
// ha hecho falta reescribir esas pantallas desde cero — solo cambiar de
// dónde vienen los actos (ver js/data.js).
//
// 2026 pasa a ser el "ahora" de la app (decisión explícita: ver README,
// sección "San Lorenzo 2026 como vista principal"). El boceto ficticio de
// 2027 con el que arrancó el proyecto no se borra — vive aparte, en
// js/sample-data.js, accesible desde Más → Borrador 2027.
import { DIAS_2026 } from './data-2026.js';
import { CATEGORIAS_2026 } from './categorias-2026.js';
import { coordenadasDeLugar } from './lugares-2026.js';

function pad2(n) {
  return String(n).padStart(2, '0');
}

export const ACTOS_2026 = DIAS_2026.flatMap((dia) =>
  dia.hitos.map((hito, i) => {
    // "orden" ya resuelve tanto las horas normales (HH:MM) como las
    // especiales (Mañana/Tarde/Noche/Madrugada) a un minuto del día; los
    // valores >=1440 son actos de la madrugada siguiente (p. ej. el
    // concierto de las 00:15 que cierra la noche del día anterior) — se
    // les asigna la fecha del día siguiente, igual que ya hacía el
    // programa ficticio de 2027 (sample-data.js), para que el resto de
    // pantallas pueda seguir comparando fechas con Date normal.
    // Nota: el único hito que cae en esta franja el día 15 (el cierre de
    // madrugada tras la última noche, ya suspendido en los datos reales)
    // queda fechado el 16 — un día sin pestaña propia en Semana — y por
    // tanto no se ve ahí; sigue visible en Hoy, Buscar y Guardado. Es un
    // caso único y ya suspendido, así que no compensa complicar el orden
    // cronológico del resto por él.
    const pasaDeMedianoche = hito.orden >= 1440;
    const minutos = pasaDeMedianoche ? hito.orden - 1440 : hito.orden;
    const diaMes = pasaDeMedianoche ? Number(dia.fecha) + 1 : Number(dia.fecha);
    const hh = pad2(Math.floor(minutos / 60));
    const mm = pad2(minutos % 60);
    const coords = coordenadasDeLugar(hito.lugar);
    return {
      id: `acto26-${dia.fecha}-${i}`,
      title: hito.texto,
      categoria: hito.categoria,
      start_time: `2026-08-${pad2(diaMes)}T${hh}:${mm}:00`,
      location: hito.lugar,
      ...(coords ? { lat: coords.lat, lng: coords.lng } : {}),
      // "pendiente" es el valor que las pantallas ya tratan como "sin
      // insignia que mostrar" — aquí no son actos pendientes, son actos ya
      // celebrados, pero reutilizamos el mismo valor neutro para no sacar
      // una insignia "confirmado" en cada fila. Solo los suspendidos
      // llevan insignia, igual que en el archivo original.
      estado: hito.estado === 'suspendido' ? 'suspendido' : 'pendiente',
      fuente: 'San Lorenzo Huesca 2026 (programa oficial, fuente propia)',
    };
  })
);

// Aviso en consola si el paquete de datos trae alguna vez una categoría
// que categorias-2026.js no conoce — si no, esos actos se pintarían en
// gris "Otros" en toda la app sin que nadie se entere.
const sinMapear = [...new Set(ACTOS_2026.map((a) => a.categoria))].filter((c) => !CATEGORIAS_2026[c]);
if (sinMapear.length) {
  console.warn('Categorías de 2026 sin color/icono en categorias-2026.js:', sinMapear);
}
