// Archivo histórico de la edición 2026 — adapta la forma de los datos de
// `fuente-2026.js` (ahora sacados solo de fiestassanlorenzo.es, no del
// paquete de Google AI Studio) a lo que ya consumen las pantallas de la app.
// Se han quitado las colecciones que el paquete anterior traía pero la web
// oficial no confirma (mairalesas con nombre, deportes con resultados,
// trofeos, cifras generales y cultura/servicios) — ver fuente-2026.js.
// Sigue sin ser el programa de 2027: nombres de artistas, toreros,
// ganaderías y horarios exactos son de la edición ya celebrada.
import { EDICION_2026_FUENTE, PRELAURENTIS_2026_FUENTE } from './fuente-2026.js';

// Exportada para que buscar.js no mantenga su propia copia (ver normaliza()).
export function sinAcentos(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function slugCategoria(nombre) {
  return sinAcentos(nombre)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Minutos desde las 00:00 del día, para poder ordenar hitos aunque la hora
// original sea un texto ("Tarde", "Noche"...) o caiga de madrugada del día
// siguiente (se suman 1440 min para que quede al final de la lista).
const ESPECIALES = { Mañana: 630, Mediodía: 750, Día: 780, Tarde: 1020, Noche: 1410, Madrugada: 1560 };

function ordenDeHora(hora) {
  if (ESPECIALES[hora] != null) return ESPECIALES[hora];
  const m = /^(\d{1,2}):(\d{2})$/.exec(hora);
  if (!m) return 9999;
  const hh = Number(m[1]);
  const mins = hh * 60 + Number(m[2]);
  return hh < 4 ? mins + 1440 : mins;
}

function pareceSuspendido(texto) {
  return /suspend|suprimid/i.test(texto);
}

function minusculasMes(fecha) {
  return fecha.replace(/\b(ENE|FEB|MAR|ABR|MAY|JUN|JUL|AGO|SEP|OCT|NOV|DIC)\b/gi, (m) => m.toLowerCase());
}

// --- Prelaurentis y Pórtico Laurentino (24 jul – 8 ago) ---
export const PRELAURENTIS_2026 = PRELAURENTIS_2026_FUENTE.timelineEvents.map((e) => ({
  fecha: minusculasMes(e.date),
  titulo: e.title,
  lugar: e.place,
  texto: e.detail,
}));

export const SOLEMNE_TRIDUO_2026 = PRELAURENTIS_2026_FUENTE.solemneTriduo;

// --- Feria Taurina de la Albahaca (incluye previa del 7–8 ago) ---
export const FERIA_TAURINA_2026 = EDICION_2026_FUENTE.taurineFair.map((f) => ({
  fecha: `${minusculasMes(f.date)} · ${f.time}`,
  festejo: f.eventType,
  ganaderia: f.ranch,
  cartel: f.lineup,
}));

// --- Escenarios musicales (se conserva la estructura por entradas, en vez
// de aplanarla en una sola frase, para no perder información) ---
export const ESCENARIOS_2026 = EDICION_2026_FUENTE.stages.map((s) => ({
  nombre: s.stage,
  horario: s.scheduleRule,
  entradas: s.entries.map((en) => ({
    fecha: minusculasMes(en.date),
    lineup: en.lineup,
    extra: en.extra || '',
  })),
}));

// --- Horario día a día (9–15 de agosto) ---
export const DIAS_2026 = EDICION_2026_FUENTE.dailySchedule.map((dia) => {
  const fecha = (dia.dateLabel.match(/\d{2}/) || ['??'])[0];
  const hitos = dia.items.map((it) => ({
    hora: it.time,
    categoria: slugCategoria(it.category),
    texto: it.title,
    lugar: it.location,
    orden: ordenDeHora(it.time),
    estado: pareceSuspendido(`${it.title} ${it.location}`) ? 'suspendido' : 'confirmado',
  }));
  return {
    fecha,
    titulo: dia.title,
    subtitulo: `${hitos.length} actos`,
    hitos,
  };
});
