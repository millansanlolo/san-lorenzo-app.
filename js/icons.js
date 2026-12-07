// Set de iconos de línea propio — nada de emojis ni librerías externas.
// Trazo uniforme (currentColor), 24x24, para que hereden el color del
// contenedor y se puedan tintar por CSS sin tocar el markup.
const PATHS = {
  sol: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.4M12 19.1v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M2.5 12h2.4M19.1 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7"/>',
  calendario: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/><circle cx="8.3" cy="14.3" r="0.9" fill="currentColor" stroke="none"/><circle cx="12" cy="14.3" r="0.9" fill="currentColor" stroke="none"/><circle cx="15.7" cy="14.3" r="0.9" fill="currentColor" stroke="none"/>',
  pin: '<path d="M12 21.5c4.6-5 7-8.7 7-11.8a7 7 0 1 0-14 0c0 3.1 2.4 6.8 7 11.8Z"/><circle cx="12" cy="9.6" r="2.4"/>',
  marcador: '<path d="M6.5 3.5h11v16.2a.6.6 0 0 1-.93.5L12 17l-4.57 3.2a.6.6 0 0 1-.93-.5V3.5Z"/>',
  libro: '<path d="M4 5.2C4 4 5 3.2 6.2 3.4c2 .3 3.9 1 5.8 2.4 1.9-1.4 3.8-2.1 5.8-2.4C19 3.2 20 4 20 5.2V18c0 1-.8 1.6-1.8 1.4-2.2-.4-4.3.2-6.2 1.6-1.9-1.4-4-2-6.2-1.6C4.8 19.6 4 19 4 18V5.2Z"/><path d="M12 5.8V21"/>',
  laurel: '<path d="M12 21c0-6 1.8-11 6-15"/><path d="M12.6 8.3c1.6-.4 2.9.4 3 2s-1.1 2.8-2.7 2.6M11.4 12.4c1.6-.2 2.6.9 2.5 2.4-.1 1.5-1.5 2.4-3 2.1M10.6 16.9c1.4 0 2.2 1.1 2 2.4-.2 1.2-1.4 1.9-2.6 1.6"/>',
  cuernos: '<path d="M12 13c-2-4-1.5-8 .3-10.3M12 13c2-4 1.5-8-.3-10.3M3.6 7.2c1.8-1 3.9-.7 5 1M20.4 7.2c-1.8-1-3.9-.7-5 1"/><path d="M8 13.2c0 3 1.8 5.3 4 5.3s4-2.3 4-5.3"/>',
  globo: '<path d="M12 2.8a5.6 5.6 0 0 1 5.6 5.7c0 4-3 7.2-4.7 8.7a1.3 1.3 0 0 1-1.8 0C9.4 15.7 6.4 12.5 6.4 8.5A5.6 5.6 0 0 1 12 2.8Z"/><path d="M11.3 17.2 10.6 21"/>',
  nota: '<path d="M9.5 17.5a2.6 2.6 0 1 1-1.8-2.5"/><path d="M9.5 17.5V5.8L18 4v10.4"/><path d="M18 14.4a2.6 2.6 0 1 1-1.8-2.5"/>',
  estrella: '<path d="m12 3 2.6 5.8 6.3.6-4.8 4.2 1.4 6.2L12 16.9 6.5 19.8l1.4-6.2L3.1 9.4l6.3-.6Z"/>',
  equis: '<path d="M5 5l14 14M19 5 5 19"/>',
  gente: '<circle cx="8.3" cy="8.2" r="2.6"/><circle cx="16.2" cy="9.4" r="2.1"/><path d="M3 20c.4-3.3 2.4-5.2 5.3-5.2s4.9 1.9 5.3 5.2"/><path d="M14.6 15.3c2.3.2 3.8 1.9 4.1 4.5"/>',
  arco: '<path d="M4.5 20.5V11A7.5 7.5 0 0 1 19.5 11v9.5"/><path d="M4.5 20.5h15M9 20.5v-6a3 3 0 0 1 6 0v6"/>',
  flecha: '<path d="M5 12h13.5M13 6.5 18.5 12 13 17.5"/>',
  lupa: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m20 20-4.3-4.3"/>',
  campana: '<path d="M6 10.5a6 6 0 0 1 12 0c0 4 1.3 5.6 2 6.5H4c.7-.9 2-2.5 2-6.5Z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
  compartir: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.7 7.6-4.2M8.2 13.3l7.6 4.2"/>',
  autobus: '<rect x="3.5" y="4.5" width="17" height="12.5" rx="3"/><path d="M3.5 10.5h17M7 20v-2.5M17 20v-2.5"/><circle cx="7.3" cy="14" r="0.9" fill="currentColor" stroke="none"/><circle cx="16.7" cy="14" r="0.9" fill="currentColor" stroke="none"/>',
  aparcamiento: '<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M9.5 16.5v-9h3.3a3 3 0 1 1 0 6H9.5"/>',
  wc: '<circle cx="8.3" cy="6.3" r="1.9"/><path d="M8.3 10.2v10M5 14h6.6M5 20.2l1.4-5M11.6 20.2l-1.4-5"/><circle cx="17.3" cy="6.3" r="1.9"/><path d="M14.8 20.2V12a2.4 2.4 0 0 1 2.4-2.4 2.4 2.4 0 0 1 2.4 2.4v8.2"/>',
  cruz: '<path d="M12 4.5v15M4.5 12h15"/><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5"/>',
  telefono: '<path d="M7.5 3.8 4.7 6.6c-1 1-1.2 2.5-.4 3.7 2.2 3.3 5.1 6.2 8.4 8.4 1.2.8 2.7.6 3.7-.4l2.8-2.8-4.2-3.3-1.5 1.5a11.6 11.6 0 0 1-4.9-4.9l1.5-1.5Z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
};

export function icon(nombre, { size = 22, relleno = false, clase = '' } = {}) {
  const d = PATHS[nombre] || '';
  return `<svg class="icono ${clase}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${relleno ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}
