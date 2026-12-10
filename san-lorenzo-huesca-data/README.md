# Paquete de Datos · Fiestas de San Lorenzo (Huesca)

Carpeta autocontenida con toda la información estructurada de las **Fiestas de San Lorenzo de Huesca** (guía base general, **Prelaurentis y Pórtico Laurentino 2026**, y archivo completo de la **Edición 2026** del 9 al 15 de agosto), lista para copiar a otro proyecto en **TypeScript / JavaScript** o en cualquier lenguaje mediante **JSON**.

## Contenido de la carpeta

```text
san-lorenzo-huesca-data/
├── README.md                          # Esta guía de uso rápido
├── schema.md                          # Diccionario de campos y estructura de datos
├── index.ts                           # Punto de entrada único TypeScript (exports + objeto SAN_LORENZO_EXPORT)
├── ts/
│   ├── sanLorenzoData.ts              # Guía general: cronología, semana 9–15, peñas, zonas y tradiciones
│   ├── prelaurentisData.ts            # Prelaurentis y Pórtico Laurentino 2026 (junio – 8 de agosto)
│   └── edition2026Data.ts             # Archivo completo 2026 (escenarios, toros, horarios 9–15, trofeos, feria)
├── json/
│   ├── san-lorenzo-completo.json      # Todo el conocimiento unificado en un único archivo JSON
│   ├── san-lorenzo-guia-general.json  # Datos base generales (sin año específico)
│   ├── prelaurentis-2026.json         # Datos de Prelaurentis y Pórtico Laurentino 2026
│   └── edicion-2026.json              # Datos completos de la semana del 9 al 15 de agosto de 2026
└── images/
    ├── hero_huesca_chupinazo_1796314383514.jpg
    ├── tradition_danzantes_basilica_1796314384337.jpg
    └── gastronomy_albahaca_chilindron_1796314385017.jpg
```

## Cómo usarlo en otro proyecto

### Opción 1 · Proyecto TypeScript / React / Next.js / Vite
Copia la carpeta `san-lorenzo-huesca-data` dentro de `src/` (o en la raíz del proyecto destino) e importa directamente desde `index.ts`:

```ts
import {
  SAN_LORENZO_EXPORT,
  PRELAURENTIS_2026_EVENTS,
  STAGES_2026,
  PENAS_RECREATIVAS,
} from './san-lorenzo-huesca-data';
```

No depende de librerías externas ni de React: son tipos e interfaces planas de TypeScript.

### Opción 2 · Cualquier lenguaje, API, base de datos o agente/LLM (JSON)
- Usa **`json/san-lorenzo-completo.json`** si necesitas toda la información junta en un único fichero (`metadata`, `guiaGeneral`, `prelaurentis2026`, `edicion2026`, `images`).
- O importa únicamente el módulo necesario (`san-lorenzo-guia-general.json`, `prelaurentis-2026.json`, `edicion-2026.json`).
- Consulta **`schema.md`** para entender el significado exacto de cada colección y propiedad.
