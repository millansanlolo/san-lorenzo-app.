# San Lorenzo 2027 — PWA (HTML + JS + Supabase)

Primera versión de la web progresiva: se abre desde un enlace, se puede
instalar en la pantalla de inicio (botón "Añadir a pantalla de inicio" /
"Instalar app" del navegador) y no depende de Android Studio ni de las
tiendas de apps. El proyecto Flutter que ya tenías (`san_lorenzo_app/`)
no se ha tocado — queda guardado como base para una app nativa (v2),
más adelante.

Sin build, sin npm, sin bundler: son archivos planos que puedes abrir
tal cual o subir a cualquier hosting estático.

## Probarla ahora mismo, sin Supabase

Si abres `index.html` tal cual, la app funciona con datos de muestra
(`js/sample-data.js`) — así puedes ver las cinco pestañas (Hoy, Semana,
Mapa, Guardado, Más) sin configurar nada todavía. Eso sí: un
navegador no deja usar `type="module"` desde un archivo abierto con
doble clic (`file://`), así que sírvela con un servidor local simple:

```
cd san_lorenzo_pwa
python3 -m http.server 8000
```

Y abre `http://localhost:8000` en el móvil o el navegador.

## Conectar con Supabase (datos reales)

1. Crea el proyecto en [supabase.com](https://supabase.com) y ejecuta el
   SQL de la pestaña "Esquema de base de datos" del documento de
   proyecto, en el mismo orden en que aparece (incluida la actualización
   de 3 dic. 2026 con los campos `estado`, `fuente`, `accesibilidad`).
2. Copia la URL del proyecto y la `anon key` (Project Settings → API) en
   `js/config.js`.
3. Recarga la página — en cuanto `config.js` tenga tus valores reales,
   la app deja de usar los datos de muestra y lee de Supabase.

## Estética

La interfaz sigue una referencia visual minimalista de tipo "app de
producto" (cabecera personalizada con avatar + saludo, titular con una
palabra en cursiva serif — Fraunces —, chips de filtro planos, navegación
inferior como píldora flotante oscura). Como no hay fotos reales del
festival que se puedan usar con garantías de derechos, cada acto se
representa con una ilustración propia: un degradado del color de su
categoría + un motivo de marca (laurel, nota musical, cuernos, confeti…)
generado en `js/arte.js` — el color sigue siendo lo que distingue la
categoría de un vistazo, el motivo es solo textura añadida. El acto más
relevante de cada lista (p. ej. "Lo siguiente" en Hoy) se muestra como
tarjeta grande con esa ilustración a pantalla completa; el resto, en
filas compactas con una miniatura de 58×58. La cabecera de las cinco
pestañas principales se pinta con `js/encabezados.js`, en vez de la
antigua barra superior fija.

## Datos de 2026 (programa oficial + guía cultural de Google AI Studio)

El archivo histórico de 2026 mezcla dos fuentes, cada una donde más fiable:

- **El programa y horario** (`prelaurentis2026` y `edicion2026` dentro de
  `js/fuente-2026.js`) viene ahora directo de `fiestassanlorenzo.es`
  (menú Programa: Prelaurentis, Pórtico laurentino, los 7 días del 9 al
  15 de agosto, Actividades infantiles y Actos religiosos), consultado
  el 13 de diciembre de 2026 — no del paquete de Google AI Studio. Ese
  paquete añadía mairalesas con nombre, resultados de torneos, trofeos
  y cifras generales que la web oficial no confirma, así que se han
  dejado fuera en vez de darlos por buenos.
- **La guía cultural y las peñas** (`guiaGeneral` dentro de
  `js/fuente-2026.js`) sigue viniendo tal cual de
  `san-lorenzo-huesca-data/`, el paquete independiente (JSON + tipos +
  imágenes) generado en Google AI Studio, copiado dentro del repo
  (`README.md`/`schema.md` propios, sin tocar) como referencia. No se
  ha tocado en este cambio.

De ahí sale todo lo demás:

- `js/fuente-2026.js` — las tres colecciones reexportadas como
  constantes JS, para poder importarlas igual que el resto de módulos
  (sin `fetch`, cacheables por el service worker). No se edita a mano:
  si hace falta corregir algo, se corrige contra la fuente (web oficial
  o paquete, según la colección) y se regenera.
- `js/data-2026.js` — deriva `DIAS_2026`, `PRELAURENTIS_2026`,
  `SOLEMNE_TRIDUO_2026`, `FERIA_TAURINA_2026` y `ESCENARIOS_2026` de
  `fuente-2026.js` con unas pocas funciones (slug de categoría sin
  acentos, orden horario, detección de actos suspendidos…).
- **San Lorenzo 2026** (dentro de Más) tiene 3 pestañas: Antes
  (Prelaurentis y Pórtico laurentino), Triduo, y Toros y escenarios (la
  feria taurina y el cartel de cada escenario musical). El día a día ya
  no vive aquí — ver la sección siguiente. Lleva además una imagen de
  cabecera real (`images/archivo-2026-cabecera.jpg`).
- **Guía cultural** usa las tradiciones reales del paquete de AI Studio
  (en vez de las fichas escritas a mano) y suma una sección nueva, "Un
  día de fiestas, hora a hora". Dos fichas llevan foto real (Danzantes,
  chilindrón) — las únicas fotografías de la app hasta ahora; el resto
  sigue con ilustración propia por no tener derechos sobre más fotos.
- **Peñas** muestra, para las seis peñas reales que aparecen en el
  paquete, su identidad, su papel en la fiesta y su zona habitual,
  además de la ficha que ya había.
- **Buscar** ignora acentos (p. ej. "chilindron" encuentra
  "chilindrón"), necesario para que el texto real se encuentre bien.

El dato `roadmapBranches` del paquete de AI Studio (ideas de producto,
incluida monetización) se ha dejado fuera a propósito: no aparece en
ningún sitio de la interfaz, porque la monetización queda fuera de
alcance para 2027.

Sobre el volumen de actos: el día a día (9-15 de agosto) reúne 228
actos reales repartidos en esos 7 días, a los que se suman los 48 hitos
de Prelaurentis y Pórtico laurentino, los 3 días del Solemne Triduo, los
8 festejos de la Feria Taurina y los 4 escenarios musicales — todo
contado directamente de lo que publica la web oficial, sin una cifra
redonda de "total de actos" porque esa fuente no la da.

## San Lorenzo 2026 como vista principal

Hoy, Semana, Mapa, Guardado y Buscar muestran el programa **real** de
San Lorenzo 2026 como si fuera el día a día actual de la app
(`js/actos-2026.js` aplana `DIAS_2026` a la misma forma de "acto" que ya
usaban estas pantallas, para no tener que reescribirlas). Es una
decisión explícita: antes 2026 vivía solo como archivo dentro de Más:
ahora es el contenido con el que se navega la app, para poder verla y
adaptarla con volumen real de cara a 2027.

Como consecuencia:

- Las categorías de toda la app pasan a ser las ~26 de
  `js/categorias-2026.js` (antes solo las usaba el archivo); el sistema
  de 10 categorías de `js/categorias.js` se mantiene para el borrador de
  2027.
- Hoy ya no tiene una cuenta atrás real ("faltan X días") ni un acto
  "de ahora mismo" — no tendría sentido sobre una edición ya celebrada —
  entra siempre por el primer acto del 9 de agosto.
- El boceto ficticio de 2027 (`js/sample-data.js`, el programa de
  muestra original de 40 actos) no se ha borrado: vive en
  `js/screens/borrador-2027.js`, de solo lectura, como punto de partida
  para cuando haya que adaptar la fiesta a 2027. Ya no aparece como
  icono en Más (para no mezclar el borrador con el contenido real), pero
  sigue siendo accesible entrando directamente a `#borrador2027`.
- El **Mapa** todavía no tiene coordenadas para los actos de 2026 — no
  quise inventar latitud/longitud de cada plaza sin verificarlas. De
  momento no muestra marcadores de actos hasta que se añadan
  coordenadas reales (sin aviso visible al usuario sobre esto; queda
  documentado aquí).

## Pulido de textos de cara al usuario

Pasada de revisión de todos los textos visibles para quitar cualquier
cosa que sonara a "en construcción" o a explicación del proceso de
desarrollo (en vez de hablarle al usuario final): el subtítulo de
Guardado y de Ajustes ya no mencionan "sin cuenta" (detalle técnico de
cómo se guarda, no algo que le importe a quien usa la app), el aviso de
Mapa sobre "no hay puntos cargados" se ha quitado (ver arriba), el de
Archivo 2026 ya no nombra la fuente de datos ("Google AI Studio"), el
de Ajustes ya no dice "esto todavía no hace nada real", y el de
Borrador 2027 ya no cuenta la historia de cómo se construyó la app.

## Qué hay ya

Cinco pestañas fijas abajo, patrón estándar de app de evento:

- **Hoy**: el acto con el que arranca el 9 de agosto, lo que pasa a la
  vez, y el resto del día del programa real de 2026. Chips de filtro por
  categoría, cada una con su color (`js/categorias-2026.js`).
- **Semana**: los siete días reales de 2026 (9–15 agosto) con pestañas,
  cada uno con su titular real (p. ej. "Día Grande de San Lorenzo:
  Danzantes, Procesión y Fangoria").
- **Mapa**: OpenStreetMap vía Leaflet (sin API key), centrado en Huesca,
  con marcadores coloreados por categoría para los actos que ya tengan
  `lat`/`lng` (todavía ninguno de 2026 — ver más arriba).
- **Guardado**: favoritos guardados en el propio móvil (`localStorage`)
  — sin necesidad de cuenta, siguiendo el principio de "sin fricción" del
  documento de proyecto.
- **Más**: agrupa las pantallas secundarias —
  - **Peñas**: ficha de cada una, con identidad/papel/zona real para las
    seis oficiales.
  - **Información práctica**: transporte, aparcamiento, aseos, primeros
    auxilios y objetos perdidos.
  - **Guía cultural**: fichas breves (pañoleta, peñas, toros, Danzantes,
    Despedida al Santo) para quien no conoce las tradiciones.
  - **Buscar**: busca a la vez en actos, peñas y el resto de 2026
    (Prelaurentis, feria taurina).
  - **Más de San Lorenzo**: lo que no es día a día — Prelaurentis,
    mairalesas y triduo, toros y escenarios, cifras y servicios.
  - **Ajustes**: preferencia de avisos para los actos guardados (de
    momento solo guarda la preferencia; no manda notificaciones reales
    todavía).
  - **Borrador 2027** ya no sale como icono en este menú (ver más
    arriba) — sigue existiendo como pantalla, solo que oculta.
- Instalable (`manifest.json` + `service-worker.js`): funciona sin
  conexión una vez visitada (excepto los datos en vivo y el mapa, que
  necesitan red).

## Lo que falta — por orden lógico

1. **Login** (opcional, solo para funciones sociales). "Magic link" por
   email de Supabase (`supabase.auth.signInWithOtp`) cuando se construya
   la Cuadrilla/check-ins — la consulta del programa nunca debe
   requerirlo.
2. **Cargar el programa real de 2027** en la tabla `actos` de Supabase
   en cuanto esté confirmado — sustituye automáticamente a 2026 en
   cuanto `js/config.js` tenga las claves reales (ver la sección de
   Supabase, más arriba). Importante: 2026 es la edición ya celebrada,
   no confirmación de 2027 (ver el documento de proyecto).
3. **Coordenadas de los actos y lugares de 2026** para que el Mapa
   tenga puntos (añadir `lat`/`lng` por lugar en `js/actos-2026.js` o en
   origen, verificadas — no se han inventado).
4. **Cuadrilla** (capa social: check-ins voluntarios, plan del día
   compartido) — ver la tabla de priorización del documento; pensada
   para después de tener la base utilitaria funcionando.
5. **Icono y logo definitivos.** Los de `icons/` son un marcador de
   posición (fondo verde laurentino + círculo albahaca) — el manual de
   identidad no define logo todavía.

## Estructura

```
san_lorenzo_pwa/
  index.html            # esqueleto de la app + navegación (píldora flotante)
  manifest.json         # metadatos de instalación (PWA)
  service-worker.js     # caché para abrir sin conexión
  css/styles.css        # paleta, tipografía y patrones de interfaz
  js/
    app.js              # router entre pestañas y pantallas secundarias
    config.js           # URL y anon key de Supabase (rellenar)
    supabase-client.js  # cliente Supabase (vía CDN, sin npm)
    data.js             # fetchActos/fetchPenas/fetchPractica + favoritos
    sample-data.js       # boceto ficticio de 2027 (Más → Borrador 2027)
    fuente-2026.js        # JSON del paquete de datos, reexportado como JS
    data-2026.js         # DIAS_2026 y el resto, derivados de fuente-2026.js
    actos-2026.js         # DIAS_2026 aplanado a la forma de "acto" de la app
    icons.js             # set de iconos de línea propio (sin emojis)
    arte.js               # ilustraciones (degradado + motivo) por categoría
    encabezados.js        # cabecera personalizada de las pestañas principales
    categorias.js        # color + icono por categoría (borrador 2027)
    categorias-2026.js   # color + icono por categoría (app principal, 2026)
    screens/              # una pantalla por pestaña + secundarias (Más)
  san-lorenzo-huesca-data/ # paquete de datos original, sin tocar (referencia)
  images/                 # fotos reales optimizadas (Guía cultural, archivo 2026)
  icons/                  # iconos de instalación (marcador de posición)
```
