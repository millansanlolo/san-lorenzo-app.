# Esquema de Datos · San Lorenzo Huesca

Documento de referencia para que cualquier desarrollador o proyecto consumidor entienda las entidades, claves y valores contenidos en los archivos de `ts/` y `json/`.

## 1. `guiaGeneral` (`ts/sanLorenzoData.ts` · `json/san-lorenzo-guia-general.json`)
Información atemporal sobre cómo funcionan las fiestas año tras año:

- **`heroMetrics`** (`HeroMetric[]`): 4 indicadores clave (`value`, `label`, `detail`).
- **`dailyChronology`** (`DailyChronologySlot[]`): evolución real de una jornada de fiestas en 6 franjas horarias (`id`, `timeRange`, `phase`, `places`, `atmosphere`, `audience`).
- **`festivalWeek`** (`FestivalDay[]`): los 7 días del `09 AGO` al `15 AGO` estructurados en bloques (`dateCode`, `dayTitle`, `highlight`, `morning`, `afternoon`, `night`).
- **`penasRecreativas`** (`PenaRecreativa[]`): las 6 peñas recreativas oficiales de Huesca (`name`, `identity`, `roleInFestival`, `usualArea`).
- **`urbanZones`** (`UrbanZone[]`): 11 espacios urbanos clave de Huesca (`zone`, `function`, `peakHours`, `profile`).
- **`traditions`** (`TraditionEntry[]`): símbolos, folclore BIC (Danzantes), gastronomía y ritos (`title`, `category`, `summary`, `culturalNote`).
- **`roadmapBranches`** (`RoadmapBranch[]`): 5 bloques de evolución del producto (`branchId`, `statusLabel`, `title`, `scope`, `monetizationOrUtility`).

## 2. `prelaurentis2026` (`ts/prelaurentisData.ts` · `json/prelaurentis-2026.json`)
Antesala completa de las fiestas antes del Chupinazo del 9 de agosto:

- **`pillars`** (`PrelaurentisPillar[]`): distinción entre *Prelaurentis Peñista*, *Pórtico Laurentino*, casetas de *Porches de Galicia* y la ruta *«Huesca se cocina al chilindrón»* (`label`, `title`, `period`, `detail`).
- **`timelineEvents`** (`PrelaurentisTimelineEvent[]`): 15 hitos cronológicos desde el 10 de junio hasta el 8 de agosto (`date`, `title`, `place`, `detail`).
- **`mairalesasBarrios`** (`RepresentativeGroup[]`): las representantes de los 8 barrios urbanos y rurales (`entity`, `mayor`, `infantil`, `note?` — incluye al Mainate de La Encarnación).
- **`mairalesasPenas`** (`RepresentativeGroup[]`): las representantes de las 6 peñas recreativas (`entity`, `mayor`, `infantil`, `note?`).
- **`solemneTriduo`** (`TriduoDay[]`): los 3 días de Triduo en la Basílica de San Lorenzo (7, 8 y 9 de agosto a las 19:30 h: `date`, `time`, `preacher`, `music`).
- **`sports`** (`PrelaurentisSportRecord[]`): competiciones deportivas y campeones del Pórtico Laurentino (`discipline`, `tournament`, `dateAndVenue`, `summary`).

## 3. `edicion2026` (`ts/edition2026Data.ts` · `json/edicion-2026.json`)
Archivo verificado de la semana grande de 2026 (9–15 de agosto):

- **`highlights`** (`Edition2026Highlight[]`): cifras y efemérides clave de 2026 (288 actos, Eclipse Total de Sol del 12 de agosto, carteles y programación).
- **`stages`** (`StageProgram2026[]`): 6 escenarios oficiales de conciertos, verbenas, folk, DJs y parques (`stage`, `scheduleRule`, `entries[]` con `date`, `lineup`, `extra?`).
- **`taurineFair`** (`TaurineEvent2026[]`): los 8 festejos de la Feria Taurina de la Albahaca 2026 (`date`, `time`, `eventType`, `ranch`, `lineup`).
- **`dailySchedule`** (`DayDetail2026[]`): horario detallado día a día (`DOM 09 AGO` a `SÁB 15 AGO`), con listado de actos (`time`, `category`, `title`, `location`).
- **`trophiesAndSports`** (`TrophyAndSport2026[]`): trofeos taurinos Albahaca de Plata, deportes y despliegue infantil por barrios (`category`, `title`, `dateAndPlace`, `detail`).
- **`cultureAndServices`** (`TrophyAndSport2026[]`): exposiciones, dimensiones del Recinto Ferial / Feria Inclusiva, Punto Violeta, BúhoBus y certamen de indumentaria.
