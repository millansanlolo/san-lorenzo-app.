// Catálogo único de categorías de actos — nombre, icono y color propio.
// Un color por categoría (en vez de 3 tonos repetidos) hace la lista mucho
// más fácil de escanear de un vistazo, como en cualquier app de eventos
// conocida. Los colores conviven con la paleta de marca (el verde
// laurentino sigue siendo el color "de casa", usado también fuera de las
// categorías: app-bar, nav activo, CTA).
export const CATEGORIAS = [
  { id: 'tradicional', nombre: 'Tradición', icono: 'laurel', color: '#0C563A' },
  { id: 'religioso', nombre: 'Religioso', icono: 'arco', color: '#6B4A8A' },
  { id: 'musica', nombre: 'Música', icono: 'nota', color: '#C23B70' },
  { id: 'taurino', nombre: 'Taurino', icono: 'cuernos', color: '#8A2E2E' },
  { id: 'infantil', nombre: 'Familiar', icono: 'gente', color: '#D97F2B' },
  { id: 'deporte', nombre: 'Deporte', icono: 'arco', color: '#2B6CB0' },
  { id: 'gastronomia', nombre: 'Gastronomía', icono: 'libro', color: '#B8862E' },
  { id: 'pirotecnia', nombre: 'Fuegos', icono: 'estrella', color: '#C2501E' },
  { id: 'penas', nombre: 'Peñas', icono: 'globo', color: '#1C8C7A' },
  { id: 'otro', nombre: 'Otros', icono: 'marcador', color: '#5c6a5e' },
];

export const CATEGORIA_POR_ID = Object.fromEntries(CATEGORIAS.map((c) => [c.id, c]));

export function categoria(id) {
  return CATEGORIA_POR_ID[id] || CATEGORIA_POR_ID.otro;
}
