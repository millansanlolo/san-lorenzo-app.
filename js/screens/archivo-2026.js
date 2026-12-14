// Menú de "San Lorenzo 2026" calcado del menú real de Programa en
// fiestassanlorenzo.es (Prelaurentis, Pórtico laurentino, los 7 días,
// Programación musical, Actividades infantiles, Actos religiosos), más
// Feria taurina al final (en la web real vive en su propia pestaña de
// arriba, "FERIA TAURINA", no dentro de este submenú — se deja aquí
// porque en la app no hay otro sitio para verla entera).
import { icon } from '../icons.js';
import { categoria2026 as categoria } from '../categorias-2026.js';
import { arteSVG } from '../arte.js';
import { PRELAURENTIS_2026, FERIA_TAURINA_2026, ESCENARIOS_2026, SOLEMNE_TRIDUO_2026, DIAS_2026 } from '../data-2026.js';

const MENU = [
  { id: 'prelaurentis', etiqueta: 'Prelaurentis' },
  { id: 'portico', etiqueta: 'Pórtico laurentino' },
  { id: 'd09', etiqueta: '09 Domingo' },
  { id: 'd10', etiqueta: '10 Lunes' },
  { id: 'd11', etiqueta: '11 Martes' },
  { id: 'd12', etiqueta: '12 Miércoles' },
  { id: 'd13', etiqueta: '13 Jueves' },
  { id: 'd14', etiqueta: '14 Viernes' },
  { id: 'd15', etiqueta: '15 Sábado' },
  { id: 'musica', etiqueta: 'Programación musical' },
  { id: 'infantil', etiqueta: 'Actividades infantiles' },
  { id: 'religioso', etiqueta: 'Actos religiosos' },
  { id: 'toros', etiqueta: 'Feria taurina' },
];

let seccion = null; // null = portada, con el menú a la vista

export async function render(root) {
  root.innerHTML = `
    <div class="encabezado-pantalla">
      <button class="btn-volver" id="btn-volver">${icon('chevron', { size: 18, clase: 'girado' })}</button>
      <div class="titulo-pantalla" style="margin:0">San Lorenzo 2026</div>
    </div>
    ${
      seccion
        ? ''
        : `<img src="images/archivo-2026-cabecera.jpg" alt="Multitud con pañoletas verdes frente a la Catedral de Huesca" style="width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:var(--r-lg);margin-bottom:14px" />
    <div class="aviso">
      El día a día ya lo tienes en <strong>Hoy</strong> y <strong>Semana</strong> — aquí está organizado como el programa oficial: Prelaurentis, Pórtico, día a día, música, infantiles y religiosos.
    </div>`
    }

    <div class="lista-menu" id="menu" style="margin-bottom:14px"></div>

    <div id="cuerpo"></div>
  `;

  root.querySelector('#btn-volver').addEventListener('click', () => {
    if (seccion) { seccion = null; render(root); }
    else location.hash = '#mas';
  });
  root.querySelector('#btn-volver .girado').style.transform = 'rotate(180deg)';

  const contenedorMenu = root.querySelector('#menu');
  contenedorMenu.innerHTML = MENU.map(
    (m) => `
    <button class="fila-menu ${seccion === m.id ? 'activo' : ''}" data-seccion="${m.id}" style="display:flex;align-items:center;justify-content:space-between;width:100%;text-align:left;padding:12px 4px;border:0;border-bottom:1px solid var(--borde,#2a332c22);background:none;font:inherit;color:${seccion === m.id ? 'var(--verde-laurentino)' : 'inherit'};font-weight:${seccion === m.id ? '700' : '500'}">
      <span>${m.etiqueta}</span>
      ${icon('chevron', { size: 15 })}
    </button>`
  ).join('');
  contenedorMenu.querySelectorAll('[data-seccion]').forEach((btn) => {
    btn.addEventListener('click', () => {
      seccion = btn.dataset.seccion;
      render(root);
      root.querySelector('#cuerpo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const cuerpo = root.querySelector('#cuerpo');
  cuerpo.innerHTML = vistaSeccion(seccion);
}

function vistaSeccion(id) {
  if (!id) return '';
  if (id === 'prelaurentis') return vistaCronologia('jul', 'Prelaurentis', '9 – 31 de julio');
  if (id === 'portico') return vistaCronologia('ago', 'Pórtico laurentino', '1 – 8 de agosto');
  if (id.startsWith('d')) return vistaDia(id.slice(1));
  if (id === 'musica') return vistaMusica();
  if (id === 'infantil') return vistaInfantil();
  if (id === 'religioso') return vistaReligioso();
  return vistaToros();
}

function cabeceraSeccion(titulo, subtitulo) {
  return `
    <div class="seccion-titulo">${titulo}</div>
    ${subtitulo ? `<p class="seccion-subtitulo">${subtitulo}</p>` : ''}
  `;
}

function vistaCronologia(mes, titulo, subtitulo) {
  const hitos = PRELAURENTIS_2026.filter((p) => p.fecha.includes(` ${mes}`));
  return `
    ${cabeceraSeccion(titulo, `${hitos.length} actos · ${subtitulo}`)}
    ${hitos.map(
      (p) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:var(--verde-laurentino);font-weight:700">${p.fecha}</div>
        <h3 style="margin:4px 0 4px">${p.titulo}</h3>
        <div class="meta" style="margin-bottom:4px">${p.lugar}</div>
        ${p.texto ? `<div class="meta">${p.texto}</div>` : ''}
      </div>`
    ).join('')}
  `;
}

function vistaDia(fecha) {
  const dia = DIAS_2026.find((d) => d.fecha === fecha);
  if (!dia) return `<p class="estado-vacio">No hay datos para este día.</p>`;
  return `
    ${cabeceraSeccion(`${fecha} de agosto`, `${dia.titulo} · ${dia.subtitulo}`)}
    ${dia.hitos.map((h) => filaHito(h)).join('')}
  `;
}

function filaHito(h, fecha) {
  const cat = categoria(h.categoria);
  return `
    <div class="fila-acto">
      <div class="icono-cat">${arteSVG(h.categoria, cat.color, 56)}</div>
      <div class="cuerpo">
        <div class="hora" style="--cat-color:${cat.color}">${fecha ? `${fecha} · ` : ''}${h.hora} · ${cat.nombre}</div>
        <h3>${h.texto}</h3>
        <div class="meta">${h.lugar ? `<span>${h.lugar}</span>` : ''}</div>
      </div>
    </div>
  `;
}

function vistaMusica() {
  return `
    ${cabeceraSeccion('Programación musical', `${ESCENARIOS_2026.length} escenarios con conciertos gratuitos cada noche`)}
    <p class="meta" style="margin-bottom:12px">La propia web oficial no tiene texto en esta página (solo imágenes) — esto se reconstruye a partir del cartel de cada noche en cada escenario.</p>
    ${ESCENARIOS_2026.map(
      (e) => `
      <div class="card">
        <h3 style="margin:0 0 4px">${e.nombre}</h3>
        <div class="meta" style="margin-bottom:8px;color:#8a948b;font-size:0.78rem">${e.horario}</div>
        ${e.entradas
          .map(
            (en) => `
          <div style="margin-bottom:6px">
            <div class="hora" style="font-family:var(--font-mono);font-size:0.7rem;color:var(--verde-laurentino);font-weight:700">${en.fecha}</div>
            <div class="meta">${en.lineup}${en.extra ? ` <span style="color:#8a948b">· ${en.extra}</span>` : ''}</div>
          </div>`
          )
          .join('')}
      </div>`
    ).join('')}
  `;
}

function vistaInfantil() {
  const items = [];
  DIAS_2026.forEach((d) => {
    d.hitos.filter((h) => h.categoria === 'infantil').forEach((h) => items.push({ ...h, fecha: d.fecha }));
  });
  return `
    ${cabeceraSeccion('Actividades infantiles', `${items.length} actividades, del 9 al 15 de agosto`)}
    <p class="meta" style="margin-bottom:12px">Hay varias que la web oficial no marca con claridad como infantiles (el boloencierro del día 13, los circos nocturnos "Yûgen" y "Tenet") — revísalas antes de darlas por aptas para niños.</p>
    ${items.map((h) => filaHito(h, `${h.fecha} ago`)).join('')}
  `;
}

function vistaReligioso() {
  return `
    ${cabeceraSeccion('Actos religiosos', 'Solemne Triduo y actos durante la semana')}
    <div class="seccion-titulo" style="font-size:0.95rem;margin-top:4px">Solemne Triduo</div>
    ${SOLEMNE_TRIDUO_2026.map(
      (t) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:#6B4A8A;font-weight:700">${t.date} · ${t.time}</div>
        <h3 style="margin:4px 0 4px">${t.preacher}</h3>
        <div class="meta">${t.music}</div>
      </div>`
    ).join('')}
    <div class="seccion-titulo" style="font-size:0.95rem;margin-top:14px">Durante la semana</div>
    ${(() => {
      const items = [];
      DIAS_2026.forEach((d) => {
        d.hitos.filter((h) => h.categoria === 'religioso').forEach((h) => items.push({ ...h, fecha: d.fecha }));
      });
      return items.map((h) => filaHito(h, `${h.fecha} ago`)).join('');
    })()}
  `;
}

function vistaToros() {
  return `
    ${cabeceraSeccion('Feria Taurina de la Albahaca', `${FERIA_TAURINA_2026.length} festejos, del 7 al 14 de agosto`)}
    ${FERIA_TAURINA_2026.map(
      (f) => `
      <div class="card">
        <div class="hora" style="font-family:var(--font-mono);font-size:0.78rem;color:#8A2E2E;font-weight:700">${f.fecha}</div>
        <h3 style="margin:4px 0 4px">${f.festejo}</h3>
        <div class="meta" style="margin-bottom:4px"><strong>${f.ganaderia}</strong></div>
        <div class="meta">${f.cartel}</div>
      </div>`
    ).join('')}
  `;
}
