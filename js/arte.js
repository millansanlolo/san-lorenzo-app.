// Generador de "arte" para las tarjetas — en vez de fotos (no tenemos
// fotos reales del festival que podamos usar con garantías), cada acto se
// representa con un degradado de color por categoría + un motivo propio
// de la marca, a tamaño grande (tarjeta destacada) o pequeño (fila
// compacta). Mismo color que ya usábamos en categorias.js/categorias-2026.js
// — el motivo es solo una textura añadida, el color sigue siendo quien
// distingue la categoría de un vistazo.

const MOTIVOS = {
  laurel: (s) => `
    <g transform="translate(${s / 2},${s / 2}) scale(${s / 190})" opacity=".92">
      <path d="M0 46 C-10 24 -6 -1 0 -28" stroke="#F3F1E8" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <ellipse cx="-9" cy="33" rx="10.5" ry="4.4" fill="#F3F1E8" transform="rotate(-38 -9 33)"/>
      <ellipse cx="9" cy="21" rx="10.5" ry="4.4" fill="#F3F1E8" transform="rotate(38 9 21)"/>
      <ellipse cx="-10" cy="7" rx="10" ry="4.2" fill="#F3F1E8" transform="rotate(-32 -10 7)"/>
      <ellipse cx="9" cy="-5" rx="10" ry="4.2" fill="#F3F1E8" transform="rotate(32 9 -5)"/>
      <ellipse cx="-4" cy="-21" rx="8.4" ry="3.6" fill="#F3F1E8" transform="rotate(-20 -4 -21)"/>
      <circle cx="0.5" cy="-31" r="3.1" fill="#F3F1E8"/>
    </g>`,
  nota: (s) => `
    <g transform="translate(${s * 0.32},${s * 0.24}) scale(${s / 58})" opacity=".92">
      <path d="M8 34 V10 l16-4.4 v22" stroke="#F3F1E8" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="5" cy="35" r="4.4" fill="#F3F1E8"/>
      <circle cx="21" cy="30.6" r="4.4" fill="#F3F1E8"/>
    </g>`,
  arco: (s) => `
    <g transform="translate(${s * 0.26},${s * 0.3}) scale(${s / 58})" opacity=".92">
      <path d="M5 35V16a13 13 0 0 1 26 0v19" stroke="#F3F1E8" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M5 35h26" stroke="#F3F1E8" stroke-width="2.8" stroke-linecap="round"/>
    </g>`,
  cuernos: (s) => `
    <g transform="translate(${s * 0.24},${s * 0.3}) scale(${s / 58})" opacity=".92">
      <path d="M6 32V16a13 13 0 0 1 26 0v16" stroke="#F3F1E8" stroke-width="2.8" fill="none" stroke-linecap="round"/>
      <path d="M6 32h26M13 32v-11a6 6 0 0 1 12 0v11" stroke="#F3F1E8" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    </g>`,
  confeti: (s) => `
    <g fill="#F3F1E8" opacity=".92">
      <circle cx="${s * 0.33}" cy="${s * 0.32}" r="${s * 0.05}"/>
      <circle cx="${s * 0.58}" cy="${s * 0.24}" r="${s * 0.035}"/>
      <circle cx="${s * 0.68}" cy="${s * 0.46}" r="${s * 0.06}"/>
      <circle cx="${s * 0.4}" cy="${s * 0.55}" r="${s * 0.04}"/>
      <circle cx="${s * 0.52}" cy="${s * 0.66}" r="${s * 0.045}"/>
    </g>`,
  llama: (s) => `
    <g transform="translate(${s * 0.5},${s * 0.56}) scale(${s / 58})" opacity=".92">
      <path d="M0 -20 C7 -10 9 -2 4 6 C9 3 11 -3 10 -8 C16 0 14 14 4 18 C-7 22 -14 12 -11 2 C-9 7 -6 7 -5 3 C-9 -4 -7 -14 0 -20Z" fill="#F3F1E8"/>
    </g>`,
  plato: (s) => `
    <g transform="translate(${s * 0.5},${s * 0.5}) scale(${s / 58})" opacity=".92">
      <circle cx="0" cy="0" r="16" fill="none" stroke="#F3F1E8" stroke-width="2.6"/>
      <circle cx="0" cy="0" r="7" fill="none" stroke="#F3F1E8" stroke-width="2.2"/>
    </g>`,
  bandera: (s) => `
    <g transform="translate(${s * 0.34},${s * 0.22}) scale(${s / 58})" opacity=".92">
      <path d="M2 2v34" stroke="#F3F1E8" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M2 3 L26 8 L2 15Z" fill="#F3F1E8"/>
    </g>`,
  astro: (s) => `
    <g transform="translate(${s * 0.5},${s * 0.46}) scale(${s / 58})" opacity=".92">
      <circle cx="0" cy="0" r="12" fill="none" stroke="#F3F1E8" stroke-width="2.4"/>
      <circle cx="9" cy="-9" r="4" fill="#F3F1E8"/>
    </g>`,
};

function motivoPara(cat) {
  const m = {
    tradicional: 'laurel', tradicion: 'laurel', costumbre: 'laurel', folclore: 'laurel', cierre: 'laurel',
    musica: 'nota', concierto: 'nota', folk: 'nota', verbena: 'nota', electronica: 'nota', festival: 'nota',
    religioso: 'arco', deporte: 'arco', 'social-deporte': 'arco',
    taurino: 'cuernos', toros: 'cuernos',
    infantil: 'confeti', inclusion: 'confeti', circo: 'confeti', barrios: 'confeti',
    pirotecnia: 'llama', chupinazo: 'llama',
    gastronomia: 'plato', comercio: 'plato',
    institucional: 'bandera', cabalgata: 'bandera', penas: 'bandera', otro: 'bandera',
    astronomia: 'astro',
  };
  return m[cat] || 'bandera';
}

function oscurecer(hex, factor = 0.55) {
  const n = parseInt(hex.replace('#', ''), 16);
  const r = Math.round(((n >> 16) & 255) * factor);
  const g = Math.round(((n >> 8) & 255) * factor);
  const b = Math.round((n & 255) * factor);
  return `rgb(${r},${g},${b})`;
}

let contador = 0;

/** SVG cuadrado de "arte" para una tarjeta: degradado del color de la
 * categoría + un motivo de marca encima. `size` es solo el viewBox lógico;
 * en CSS se escala al tamaño real del contenedor (width/height:100%). */
export function arteSVG(cat, color, size = 120) {
  contador += 1;
  const id = `g${contador}`;
  const motivo = MOTIVOS[motivoPara(cat)](size);
  return `
    <svg width="100%" height="100%" viewBox="0 0 ${size} ${size}" preserveAspectRatio="xMidYMid slice" style="display:block">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${color}"/>
          <stop offset="100%" stop-color="${oscurecer(color)}"/>
        </linearGradient>
      </defs>
      <rect width="${size}" height="${size}" fill="url(#${id})"/>
      <circle cx="${size * 0.84}" cy="${size * 0.12}" r="${size * 0.3}" fill="#fff" opacity=".08"/>
      <circle cx="${size * 0.1}" cy="${size * 0.88}" r="${size * 0.4}" fill="#000" opacity=".1"/>
      ${motivo}
    </svg>`;
}
