import { sinAcentos } from './data-2026.js';

// Coordenadas reales de lugares fijos de Huesca que aparecen en el
// programa de San Lorenzo 2026, para poder pintarlos en el Mapa
// (js/screens/mapa.js) sin tocar esa pantalla: actos-2026.js las añade a
// cada acto cuyo "lugar" coincide con uno de estos puntos.
//
// Fuente de cada coordenada: wiki.openstreetmap.org/wiki/Huesca (mapa
// colaborativo de OpenStreetMap) o una ficha turística con mapa
// incrustado (airial.travel, spainseeker.com), consultadas en dic. 2026 y
// cruzadas entre sí cuando ha sido posible (p. ej. Plaza de Navarra
// encaja con la Estación Intermodal, junto a la que está). Nunca
// coordenadas inventadas de memoria: si un lugar no tiene fuente
// verificada, no está en esta lista y sus actos sencillamente no se
// pintan en el mapa (el mismo criterio que ya aplicaba la pantalla a
// cualquier acto sin lat/lng).
//
// "Plaza de San Lorenzo" y "Plaza de la Catedral" usan el punto del
// propio edificio (Basílica / Catedral) que da nombre y fachada a cada
// plaza: no son una coordenada distinta, es el mismo sitio real.
//
// Pendientes de verificar (no incluidos a propósito, no por olvido):
// Palacio de Congresos, Plaza General Alsina, Plaza Santo Domingo, Coso
// Alto/Coso Bajo (son calles, no un punto). Y, aparte de estos lugares
// fijos: ninguna ubicación de servicios (baños, info, primeros auxilios,
// parking) ni de casetas de peñas — la web oficial del programa no las
// lista; haría falta otra fuente (otra página de la web oficial, o datos
// que aportes tú) para poder pintarlas.
export const LUGARES_2026 = {
  'catedral de huesca': { lat: 42.14056, lng: -0.40806 },
  'plaza de la catedral': { lat: 42.14056, lng: -0.40806 },
  'basilica de san lorenzo': { lat: 42.1368700, lng: -0.4061014 },
  'plaza de san lorenzo': { lat: 42.1368700, lng: -0.4061014 },
  'plaza san lorenzo': { lat: 42.1368700, lng: -0.4061014 },
  'plaza de toros': { lat: 42.1404870, lng: -0.4053288 },
  'plaza luis lopez allue': { lat: 42.1380224, lng: -0.4080947 },
  'plaza de navarra': { lat: 42.1343, lng: -0.4094 },
  'porches de galicia': { lat: 42.1365502, lng: -0.4085897 },
  'plaza san antonio': { lat: 42.1350647, lng: -0.4075746 },
  'plaza de san antonio': { lat: 42.1350647, lng: -0.4075746 },
};

// Busca una coincidencia única y sin ambigüedad para el texto libre de
// "lugar" de un acto (p. ej. "Plaza de la Catedral y centro" o "Coso
// Bajo, Plaza de San Lorenzo"). Dos salvaguardas a propósito:
//  - Si el texto encadena varios lugares distintos ("→", o más de un
//    nombre conocido a la vez: itinerarios de procesiones, recorridos),
//    no se pinta ningún punto: un único pin falsearía dónde pasa el acto.
//  - Si no coincide con ningún lugar conocido, tampoco se pinta: mejor
//    ausente que inventado.
export function coordenadasDeLugar(lugar) {
  if (!lugar || lugar.includes('→')) return null;
  const texto = sinAcentos(lugar).toLowerCase();
  const encontrados = Object.entries(LUGARES_2026).filter(([nombre]) => texto.includes(nombre));
  if (encontrados.length !== 1) return null;
  return encontrados[0][1];
}
