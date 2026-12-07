import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { ACTOS_DEMO, PENAS_DEMO, PRACTICA_DEMO } from './sample-data.js';

const CONFIGURADO = !SUPABASE_URL.includes('TU-PROYECTO') && !SUPABASE_ANON_KEY.includes('TU-ANON-KEY');

// El cliente de Supabase se importa SOLO cuando hace falta (config.js ya
// relleno) y dentro de un try/catch: así, si el CDN no carga (sin
// conexión, red restringida, CDN caído), la app sigue funcionando con
// datos de muestra en vez de romperse entera.
let supabasePromise = null;
function getSupabase() {
  if (!CONFIGURADO) return Promise.resolve(null);
  if (!supabasePromise) {
    supabasePromise = import('./supabase-client.js')
      .then((m) => m.supabase)
      .catch((err) => {
        console.error('No se pudo cargar el cliente de Supabase (¿sin conexión?):', err);
        return null;
      });
  }
  return supabasePromise;
}

/** Trae los actos ordenados por hora. Si Supabase no está configurado
 * todavía (config.js con los valores de ejemplo) o no se puede contactar,
 * usa datos de muestra para que la app sea navegable desde el primer
 * momento. */
export async function fetchActos() {
  const supabase = await getSupabase();
  if (!supabase) return [...ACTOS_DEMO].sort(byStart);
  const { data, error } = await supabase
    .from('actos')
    .select('*')
    .order('start_time', { ascending: true });
  if (error) {
    console.error('Error cargando actos de Supabase:', error.message);
    return [...ACTOS_DEMO].sort(byStart);
  }
  return data;
}

export async function fetchPenas() {
  const supabase = await getSupabase();
  if (!supabase) return PENAS_DEMO;
  const { data, error } = await supabase.from('penas').select('*').order('name');
  if (error) {
    console.error('Error cargando peñas de Supabase:', error.message);
    return PENAS_DEMO;
  }
  return data;
}

function byStart(a, b) {
  return new Date(a.start_time) - new Date(b.start_time);
}

/** Información práctica (transporte, aparcamiento, aseos...). Es contenido
 * editorial propio de la app, no depende de Supabase ni de ningún año. */
export async function fetchPractica() {
  return PRACTICA_DEMO;
}

// --- "Mi San Lorenzo": favoritos guardados en el propio dispositivo ---
// Principio del proyecto: consultar y guardar favoritos no debe exigir
// crear una cuenta. Cuando exista login, esto se podrá sincronizar con
// la tabla `favoritos` de Supabase sin cambiar la pantalla que lo usa.
const FAVORITOS_KEY = 'san-lorenzo:favoritos';

export function getFavoritos() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITOS_KEY) || '[]');
  } catch {
    return [];
  }
}

export function toggleFavorito(actoId) {
  const favs = new Set(getFavoritos());
  favs.has(actoId) ? favs.delete(actoId) : favs.add(actoId);
  try {
    localStorage.setItem(FAVORITOS_KEY, JSON.stringify([...favs]));
  } catch {
    /* almacenamiento no disponible (modo privado, etc.) — se ignora */
  }
  return favs;
}
