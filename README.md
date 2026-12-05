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
(`js/sample-data.js`) — así puedes ver las cinco pantallas (Hoy, Semana,
Mapa, Mi San Lorenzo, Guía) sin configurar nada todavía. Eso sí: un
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

## Qué hay ya

- **Hoy**: lo siguiente que pasa, lo que pasa a la vez, y el resto del
  día — responde a "qué está pasando ahora" sin tener que repasar el
  programa entero.
- **Semana**: los siete días (9–15 agosto) con pestañas, cada uno con su
  carácter (ver el documento de proyecto, sección "Semana laurentina").
- **Mapa**: OpenStreetMap vía Leaflet (sin API key), centrado en Huesca,
  con marcadores de los actos que ya tengan `lat`/`lng`.
- **Mi San Lorenzo**: favoritos guardados en el propio móvil
  (`localStorage`) — sin necesidad de cuenta, siguiendo el principio de
  "sin fricción" del documento de proyecto.
- **Guía**: fichas culturales breves (pañoleta, peñas, toros, Danzantes,
  Despedida al Santo) para quien no conoce las tradiciones.
- Instalable (`manifest.json` + `service-worker.js`): funciona sin
  conexión una vez visitada (excepto los datos en vivo y el mapa, que
  necesitan red).

## Lo que falta — por orden lógico

1. **Login** (opcional, solo para funciones sociales). "Magic link" por
   email de Supabase (`supabase.auth.signInWithOtp`) cuando se construya
   la Cuadrilla/check-ins — la consulta del programa nunca debe
   requerirlo.
2. **Cargar el programa real de 2027** en la tabla `actos`, sustituyendo
   los datos de muestra. Importante: la guía de 2026 es histórico, no
   confirmación de 2027 (ver el documento de proyecto).
3. **Coordenadas de peñas y más actos** para que el Mapa tenga más
   puntos (añadir `lat`/`lng` donde falte).
4. **Cuadrilla** (capa social: check-ins voluntarios, plan del día
   compartido) — ver la tabla de priorización del documento; pensada
   para después de tener la base utilitaria funcionando.
5. **Icono y logo definitivos.** Los de `icons/` son un marcador de
   posición (fondo verde laurentino + círculo albahaca) — el manual de
   identidad no define logo todavía.

## Estructura

```
san_lorenzo_pwa/
  index.html          # esqueleto de la app + navegación inferior
  manifest.json        # metadatos de instalación (PWA)
  service-worker.js    # caché para abrir sin conexión
  css/styles.css       # paleta y tipografía del manual de identidad
  js/
    app.js             # router entre pantallas
    config.js           # URL y anon key de Supabase (rellenar)
    supabase-client.js  # cliente Supabase (vía CDN, sin npm)
    data.js             # fetchActos/fetchPenas + favoritos locales
    sample-data.js       # datos de muestra para probar sin Supabase
    screens/             # una pantalla por pestaña
  icons/                # iconos de instalación (marcador de posición)
```
