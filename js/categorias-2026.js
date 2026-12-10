// Paleta de categorías SOLO para el archivo histórico de 2026 — son las
// etiquetas tal cual las usaba la fuente externa (ai.studio), mucho más
// granulares que las 10 categorías con las que trabaja el resto de la app
// (ver js/categorias.js). Vive aparte a propósito: no se mezcla con el
// programa de 2027.
const DEFECTO = { nombre: 'Otros', icono: 'marcador', color: '#5c6a5e' };

export const CATEGORIAS_2026 = {
  costumbre: { nombre: 'Costumbre', icono: 'libro', color: '#8a6d3b' },
  tradicion: { nombre: 'Tradición', icono: 'laurel', color: '#0C563A' },
  institucional: { nombre: 'Institucional', icono: 'marcador', color: '#4A5568' },
  electronica: { nombre: 'Electrónica', icono: 'nota', color: '#7A3FA0' },
  chupinazo: { nombre: 'Chupinazo', icono: 'estrella', color: '#D4341C' },
  cabalgata: { nombre: 'Cabalgata', icono: 'gente', color: '#CC7A1E' },
  musica: { nombre: 'Música', icono: 'nota', color: '#C23B70' },
  penas: { nombre: 'Peñas', icono: 'globo', color: '#1C8C7A' },
  infantil: { nombre: 'Infantil', icono: 'gente', color: '#D97F2B' },
  toros: { nombre: 'Toros', icono: 'cuernos', color: '#8A2E2E' },
  verbena: { nombre: 'Verbena', icono: 'nota', color: '#B2461F' },
  religioso: { nombre: 'Religioso', icono: 'arco', color: '#6B4A8A' },
  folclore: { nombre: 'Folclore', icono: 'laurel', color: '#2F7A4F' },
  folk: { nombre: 'Folk', icono: 'nota', color: '#4F8F6B' },
  pirotecnia: { nombre: 'Pirotecnia', icono: 'estrella', color: '#C2501E' },
  concierto: { nombre: 'Concierto', icono: 'nota', color: '#9C3B6B' },
  gastronomia: { nombre: 'Gastronomía', icono: 'libro', color: '#B8862E' },
  comercio: { nombre: 'Comercio', icono: 'marcador', color: '#5A6B8C' },
  deporte: { nombre: 'Deporte', icono: 'arco', color: '#2B6CB0' },
  astronomia: { nombre: 'Astronomía', icono: 'sol', color: '#1F3A5F' },
  barrios: { nombre: 'Barrios', icono: 'marcador', color: '#7A8F4A' },
  inclusion: { nombre: 'Inclusión', icono: 'gente', color: '#2E8B8B' },
  circo: { nombre: 'Circo', icono: 'globo', color: '#A6467A' },
  festival: { nombre: 'Festival', icono: 'nota', color: '#C2821E' },
  'social-deporte': { nombre: 'Social / Deporte', icono: 'arco', color: '#2B6CB0' },
  cierre: { nombre: 'Cierre', icono: 'laurel', color: '#17211B' },
};

export function categoria2026(slug) {
  return CATEGORIAS_2026[slug] || DEFECTO;
}

// Versión en lista (con el id incluido) para pintar chips de filtro y
// leyendas, igual que CATEGORIAS en js/categorias.js.
export const CATEGORIAS_2026_LISTA = Object.entries(CATEGORIAS_2026).map(([id, c]) => ({ id, ...c }));
