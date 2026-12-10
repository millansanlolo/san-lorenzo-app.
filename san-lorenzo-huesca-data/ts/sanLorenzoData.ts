export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface DailyChronologySlot {
  id: string;
  timeRange: string;
  phase: string;
  places: string;
  atmosphere: string;
  audience: string;
}

export interface FestivalDay {
  dateCode: string;
  dayTitle: string;
  highlight: string;
  morning: string;
  afternoon: string;
  night: string;
}

export interface PenaRecreativa {
  name: string;
  identity: string;
  roleInFestival: string;
  usualArea: string;
}

export interface UrbanZone {
  zone: string;
  function: string;
  peakHours: string;
  profile: string;
}

export interface TraditionEntry {
  title: string;
  category: string;
  summary: string;
  culturalNote: string;
}

export interface RoadmapBranch {
  branchId: string;
  statusLabel: string;
  title: string;
  scope: string;
  monetizationOrUtility: string;
}

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '09–15 Ago',
    label: 'Semana Laurentina',
    detail: 'Desde el almuerzo del 9 a la traca del 15',
  },
  {
    value: '10 Ago · 08:30',
    label: 'Día Grande',
    detail: 'Albahaca, Danzantes y Procesión',
  },
  {
    value: '6 Peñas',
    label: 'Motor en la calle',
    detail: 'Charangas, carpas y Tendido de Sol',
  },
  {
    value: 'Blanco y verde',
    label: 'Identidad común',
    detail: 'Pañoleta verde, albahaca y porrón',
  },
];

export const DAILY_CHRONOLOGY: DailyChronologySlot[] = [
  {
    id: 'amanecer',
    timeRange: '07:30 – 11:30',
    phase: 'Almuerzos, dianas, vaquillas y tradición',
    places: 'Bares del centro, Basílica, Plaza de Toros y barrios',
    atmosphere:
      'El día 9 arranca con el almuerzo laurentino (huevos fritos con jamón, longaniza, migas y melocotón con vino) antes del Saludo al Santo (09:00) y el cohete. El 10 protagonizan la mañana el reparto de albahaca, Danzantes y procesión; del 11 al 15 se celebran los pasacalles de peñas (07:30) y vaquillas matinales (08:00), junto a Gigantes, Cabezudos y Caballicos.',
    audience: 'Cuadrillas, familias y veteranos',
  },
  {
    id: 'vermu',
    timeRange: '11:30 – 15:30',
    phase: 'Chupinazo, vermú, charangas y mesa',
    places: 'Plaza de la Catedral, El Coso, Porches, Plaza López Allué y hogares',
    atmosphere:
      'El día 9 concentra el izado de banderas (10:15), el Chupinazo (12:00) y la Cabalgata del Pregón. El resto de la semana domina el vermú torero con charangas, actos como la Fiesta del Comercio Oscense y las comidas familiares —con el pollo al chilindrón como plato central del 10 de agosto—.',
    audience: 'Toda la ciudad',
  },
  {
    id: 'previa',
    timeRange: '16:00 – 18:00',
    phase: 'Descanso del calor o previa peñista',
    places: 'Domicilios, sedes de peñas y Plaza de Navarra',
    atmosphere:
      'En las horas de más calor, la ciudad se divide entre la siesta estratégica y las previas de cuadrillas con porrón, café y música antes de la salida de las charangas hacia el coso taurino (17:00–17:30).',
    audience: 'Cuadrillas y peñistas',
  },
  {
    id: 'toros',
    timeRange: '18:00 – 21:00',
    phase: 'Subida a los toros, Tendido de Sol y parques',
    places: 'Plaza de Toros, Parque Miguel Servet y barrios',
    atmosphere:
      'Pasacalles multitudinario desde Plaza de Navarra hacia la Avenida Santo Grial. A las 18:30 comienzan la becerrada (día 9), las corridas de la Feria de la Albahaca (10–13) y rejones (14), con Sombra siguiendo la lidia y el Tendido de Sol convertido en fiesta continua. En paralelo, parques de agua e hinchables y música en el Parque Miguel Servet.',
    audience: 'Peñas, afición taurina y familias',
  },
  {
    id: 'bajada',
    timeRange: '21:00 – 00:00',
    phase: 'Bajada de los toros, El Tubo, verbenas y fuegos',
    places: 'El Tubo, Plaza López Allué, Plaza General Alsina y Parque Universidad',
    atmosphere:
      'La marea blanca y verde baja junta al centro para cenar de tapas o bocadillos en El Tubo. A la vez suenan el folk en Plaza General Alsina (iberi@huesca.folk), las orquestas en Plaza Luis López Allué y los castillos de fuegos artificiales en el Parque Universidad (23:00–23:30). El día 15, la emoción se concentra a las 23:30 en la Basílica con la Despedida al Santo.',
    audience: 'Todos los públicos',
  },
  {
    id: 'noche',
    timeRange: '00:15 – 07:00',
    phase: 'Palacio de Congresos, carpas y Recinto Ferial',
    places: 'Palacio de Congresos, Plaza de Navarra, Fueros de Aragón y Ferial',
    atmosphere:
      'Grandes conciertos gratuitos en la explanada del Palacio de Congresos desde las 00:15, sesiones de DJs hasta el amanecer, barras de las peñas en Plaza de Navarra y Plaza de los Fueros, propuestas nocturnas en Parque Universidad y las atracciones del Recinto Ferial.',
    audience: 'Público nocturno y juvenil',
  },
];

export const FESTIVAL_WEEK: FestivalDay[] = [
  {
    dateCode: '09 AGO',
    dayTitle: 'Víspera, Almuerzo Laurentino y Chupinazo',
    highlight: 'Almuerzos desde las 08:00 · Saludo al Santo (09:00) · Chupinazo (12:00)',
    morning:
      'Desde las 08:00, almuerzos populares en bares y cuadrillas (huevos fritos con jamón, longaniza, migas y melocotón con vino). A las 09:00, "El nueve a las nueve" en Salesianos y colocación de la primera pañoleta en el Saludo al Santo. A las 10:15 izado de banderas y a las 12:00 Pregón y Chupinazo en la Plaza de la Catedral, seguido de la Cabalgata inaugural (12:15).',
    afternoon:
      'Ambiente continuo de charangas por el Coso y Porches de Galicia, parques infantiles en el Parque Miguel Servet, salida de las peñas desde Plaza de Navarra (17:00) y Becerrada de las Peñas y Casta Aragonesa en la Plaza de Toros (18:30).',
    night:
      'Solemnes Completas en la Basílica de San Lorenzo, arranque de las verbenas con orquesta en la Plaza Luis López Allué (desde las 20:30–21:00), apertura de barras en Plaza de Navarra y Plaza de los Fueros, y primera noche de conciertos en el Palacio de Congresos y Recinto Ferial.',
  },
  {
    dateCode: '10 AGO',
    dayTitle: 'Día Grande de San Lorenzo',
    highlight: 'Albahaca (08:00) · Danzantes (08:30) · Procesión (09:15) · Fuegos (23:30)',
    morning:
      'Reparto de albahaca fresca en el Coso Bajo al repique de campanas (08:00), primera actuación de los Danzantes frente a la Basílica (08:30) con espadas, palos y cintas, Solemne Procesión del busto-relicario por el casco histórico (09:15) y Misa Pontifical.',
    afternoon:
      'Comida tradicional en familia en torno al pollo al chilindrón (14:00), previa peñista y primera gran corrida de la Feria Taurina de la Albahaca en la Plaza de Toros (18:30), con pasacalles y animación infantil en plazas céntricas.',
    night:
      'Bajada de las peñas hacia El Tubo y el centro, verbenas populares, primer espectáculo de fuegos artificiales en el Parque Universidad (23:30) y conciertos estelares gratuitos desde las 00:15 en el Palacio de Congresos.',
  },
  {
    dateCode: '11 AGO',
    dayTitle: 'Fiesta del Comercio y Segunda de Danzantes',
    highlight: 'Danzantes (mañana) · Fiesta del Comercio Oscense · Corrida (18:30)',
    morning:
      'Dianas y primera suelta de vaquillas matinales en la Plaza de Toros (08:00), actuación de los Danzantes de Huesca en la Fiesta del Comercio Oscense (Plaza Luis López Allué, 09:30) y visitas sociales a residencias, además de cabezudos por los barrios.',
    afternoon:
      'Vermú musical en Porches de Galicia y Plaza de Navarra, subida de charangas y segunda corrida de la feria taurina (18:30) con lleno en el Tendido de Sol.',
    night:
      'Actuaciones de folclore y folk en Plaza General Alsina, bailes de orquesta en Plaza Luis López Allué y madrugada musical en el Palacio de Congresos y las carpas de las peñas.',
  },
  {
    dateCode: '12 AGO',
    dayTitle: 'Eje Central, Parques y Feria Inclusiva',
    highlight: 'Parque Miguel Servet · Corrida (18:30) · Feria Inclusiva (19:00–20:30)',
    morning:
      'Suelta de vaquillas matinales (08:00), talleres infantiles y recorrido de Gigantes y Cabezudos por zonas residenciales de la ciudad.',
    afternoon:
      'Programación cultural en el Parque Miguel Servet y Centro Cultural Manuel Benito Moliner, tercera corrida de feria en la Plaza de Toros (18:30) y primera franja de Feria Inclusiva sin ruido ni luces agresivas en el Recinto Ferial (19:00–20:30).',
    night:
      'Cenas de cuadrilla en El Tubo y terrazas del centro, verbena en Plaza Luis López Allué y conciertos nocturnos hasta el amanecer.',
  },
  {
    dateCode: '13 AGO',
    dayTitle: 'Mitad de Semana, Encierro Infantil y Fuegos',
    highlight: 'Pasacalles (07:30) · Vaquillas (08:00) · Encierro infantil (11:00) · Fuegos (23:00)',
    morning:
      'Pasacalles tempranero de las peñas hacia el coso (07:30), vaquillas matinales con charanga (08:00), encierro infantil desde la Plaza de San Lorenzo hasta la Plaza de Toros (11:00) y parques de hinchables en los barrios.',
    afternoon:
      'Vermús prolongados en el Coso y Plaza de Navarra, cuarta corrida de abono (18:30) y segunda jornada de Feria Inclusiva en el Recinto Ferial (19:00–20:30).',
    night:
      'Segunda sesión de fuegos artificiales en el Parque Universidad (23:00), conciertos en el Palacio de Congresos y plena actividad nocturna en carpas y bares.',
  },
  {
    dateCode: '14 AGO',
    dayTitle: 'Barrios, Gaiteros, Rejones y Última Gran Noche',
    highlight: 'Parques de agua · Corrida de rejones (18:30) · Trobada de Gaiteros (19:00)',
    morning:
      'Recorrido de Gigantes, Cabezudos y Caballicos con gaiteros por Santo Domingo, San Martín y San Lorenzo, además de parques infantiles con juegos de agua en barrios como María Auxiliadora o Martínez de Velasco.',
    afternoon:
      'Tradicional corrida de rejones en la Plaza de Toros (18:30), XIII Trobada de Gaiteros de Aragón por distintos puntos de la ciudad (19:00) y ciclo "Suena la Jota" y danza en el Solárium del Parque Miguel Servet.',
    night:
      'Orquestas y música en Plaza de Navarra y Plaza Luis López Allué y última gran madrugada musical en el Palacio de Congresos antes del cierre.',
  },
  {
    dateCode: '15 AGO',
    dayTitle: 'Mayores, Ofrenda y Despedida al Santo',
    highlight: 'Homenaje a Mayores · Ofrenda (19:00) · Despedida al Santo (23:30) · Traca (00:00)',
    morning:
      'Vaquillas matinales (08:00), homenaje a las personas mayores con reparto de migas en el Palacio de Congresos, Grandes Premios de Ciclismo en Avenida Monreal, hinchables refrescantes en Parque San Martín y misas solemnes en la Basílica.',
    afternoon:
      'Últimas actividades en barrios (17:30) y multitudinaria Ofrenda de Flores y Frutos a San Lorenzo desde Av. Monreal por El Coso hasta la Basílica (19:00), con Danzantes, Banda de Música y cientos de oscenses con el traje tradicional del Alto Aragón.',
    night:
      'Cabalgata Fin de Fiestas desde Santo Domingo hasta San Lorenzo (22:45), emotiva Despedida al Santo ante la Basílica cantando "¡Adiós, San Lorenzo, adiós!" con las pañoletas en alto (23:30) y pasacalles hasta Plaza de Navarra para la traca final (00:00).',
  },
];

export const PENAS_RECREATIVAS: PenaRecreativa[] = [
  {
    name: 'Alegría Laurentina',
    identity: 'Peña histórica oscense',
    roleInFestival:
      'Dinamización de almuerzos del día 9, dianas, charangas matinales, rondas y presencia constante en el Tendido de Sol.',
    usualArea: 'Centro, Plaza de Navarra y Plaza de Toros',
  },
  {
    name: 'Peña Zoiti',
    identity: 'Referente juvenil y peñista',
    roleInFestival:
      'Gran poder de convocatoria entre cuadrillas jóvenes, pasacalles con charanga, previas de tarde y sesiones nocturnas.',
    usualArea: 'Plaza de Navarra, El Coso y Tendido de Sol',
  },
  {
    name: 'Peña La Parrilla',
    identity: 'Tradición, calle y Saludo al Santo',
    roleInFestival:
      'Impulsora del Saludo al Santo y colocación de la pañoleta el 9 a las 09:00, reparto de melocotón con vino y pasacalles.',
    usualArea: 'Plaza de San Lorenzo, El Tubo y Coso Alto',
  },
  {
    name: 'Los Que Faltaban',
    identity: 'Espíritu festivo continuo',
    roleInFestival:
      'Actividad constante desde los almuerzos y mediodías hasta las subidas a los toros y la programación musical en sus barras.',
    usualArea: 'El Tubo, centro urbano y carpas',
  },
  {
    name: 'Peña Los 30',
    identity: 'Arraigo popular y cercanía',
    roleInFestival:
      'Encuentros intergeneracionales, almuerzos populares, mairalesas y ambiente inconfundible en vaquillas y corridas.',
    usualArea: 'Centro, Plaza de Navarra y entorno taurino',
  },
  {
    name: "Peña 10 d'Agosto",
    identity: 'Compromiso con el día grande',
    roleInFestival:
      'Participación activa en los actos tradicionales, pasacalles hacia la Plaza de Toros y programación nocturna.',
    usualArea: 'Casco Histórico, Coso y Plaza de Toros',
  },
];

export const URBAN_ZONES: UrbanZone[] = [
  {
    zone: 'Plaza de la Catedral',
    function: 'Izado de banderas, lectura del pregón y Chupinazo inaugural',
    peakHours: '09 Ago · 10:15–13:00',
    profile: 'Toda la ciudad vestida de blanco y verde',
  },
  {
    zone: 'Basílica y Plaza de San Lorenzo',
    function: 'Saludo al Santo (9), Danzantes (10), Ofrenda (15) y Despedida',
    peakHours: '09 Ago 09:00 · 10 Ago 08:30 · 15 Ago 19:00 y 23:30',
    profile: 'Familias, devotos y peñas en el cierre',
  },
  {
    zone: 'Plaza de Toros (Av. Santo Grial)',
    function: 'Pasacalles (07:30), vaquillas (08:00), becerrada (9) y corridas/rejones',
    peakHours: '08:00–09:30 y 18:00–21:00',
    profile: 'Peñistas en Tendido de Sol y afición en Sombra',
  },
  {
    zone: 'El Coso y Porches de Galicia',
    function: 'Almuerzos del 9, Cabalgata del Pregón, reparto de albahaca y vermú',
    peakHours: '08:30–15:30 y 17:30–19:00',
    profile: 'Transversal: cuadrillas, vecinos y visitantes',
  },
  {
    zone: 'Plaza Luis López Allué (El Mercado)',
    function: 'Verbenas populares con orquestas y Fiesta del Comercio Oscense',
    peakHours: '11:30–14:00 y 20:30–02:00',
    profile: 'Público familiar, mayores y ambiente castizo',
  },
  {
    zone: 'Plaza de Navarra y Fueros de Aragón',
    function: 'Carpas de peñas, salida hacia los toros (17:00), DJs y traca final',
    peakHours: '13:00–17:30 y 22:00–05:00',
    profile: 'Jóvenes, cuadrillas y socios de peñas',
  },
  {
    zone: 'El Tubo y Casco Antiguo',
    function: 'Almuerzos matinales, cena tras los toros, tapas y bares nocturnos',
    peakHours: '09:00–11:30 y 21:00–04:30',
    profile: 'Grupos de amigos y ambiente nocturno tradicional',
  },
  {
    zone: 'Plaza General Alsina',
    function: 'Escenario cultural y conciertos del ciclo iberi@huesca.folk',
    peakHours: '19:30–00:30',
    profile: 'Público cultural y familiar',
  },
  {
    zone: 'Parque Miguel Servet y Parque Universidad',
    function: 'Banda de Música, "Suena la Jota", festivales y fuegos artificiales',
    peakHours: '18:00–01:00 (Fuegos 23:00–23:30)',
    profile: 'Familias, paseantes y público nocturno',
  },
  {
    zone: 'Palacio de Congresos y Recinto Ferial',
    function: 'Conciertos gratuitos, homenaje a mayores (15), atracciones y Feria Inclusiva',
    peakHours: '19:00–20:30 (Inclusiva) y 00:15–06:30',
    profile: 'Multitudinario de noche; familiar de tarde',
  },
  {
    zone: 'Barrios de Huesca',
    function: 'Gigantes, Cabezudos, gaiteros y parques infantiles de agua e hinchables',
    peakHours: '10:30–14:00 y 17:30–20:30',
    profile: 'Vecinos y familias en Santo Domingo, San Martín, María Auxiliadora o San José',
  },
];

export const TRADITIONS: TraditionEntry[] = [
  {
    title: 'El almuerzo laurentino del 9 de agosto',
    category: 'Rito de inicio',
    summary:
      'Antes del Saludo al Santo y del Chupinazo, bares, sociedades y cuadrillas de Huesca se reúnen desde las 08:00 para almorzar fuerte: huevos fritos con jamón, chorizo, longaniza, tomate o migas, regados con vino en porrón y melocotón con vino.',
    culturalNote:
      'Es la verdadera toma de contacto de las cuadrillas jóvenes y veteranas antes de subir a la Plaza de la Catedral.',
  },
  {
    title: 'La albahaca y la pañoleta verde',
    category: 'Símbolos del vestir',
    summary:
      'El atuendo laurentino exige camisa o camiseta blanca, pantalón blanco y pañoleta verde al cuello acompañada de un ramillete de albahaca fresca.',
    culturalNote:
      'La mañana del 9 se coloca la primera pañoleta a San Lorenzo (09:00) y a San Juan Bosco en Salesianos ("El nueve a las nueve"); el 10 a las 08:00 se reparte albahaca por el Coso Bajo.',
  },
  {
    title: 'Los Danzantes de Huesca',
    category: 'Folclore declarado BIC',
    summary:
      'Veintiocho danzantes interpretan los dances ancestrales de espadas, palos viejos, palos nuevos, cintas y el degollán al son de la Banda de Música.',
    culturalNote:
      'Su actuación principal es el 10 de agosto a las 08:30 frente a la Basílica, repitiendo el día 11 en la Fiesta del Comercio (Plaza Luis López Allué) y residencias, y acompañando la Ofrenda del 15.',
  },
  {
    title: 'Pollo al chilindrón y melocotón con vino',
    category: 'Gastronomía festiva',
    summary:
      'Guiso tradicional de pollo con pimiento rojo, tomate, cebolla, ajo y jamón que reúne a las familias en la mesa el 10 y el 15 de agosto.',
    culturalNote:
      'Junto al melocotón con vino tinto ("vino baturro") en porrón, define el sabor popular de las mesas y previas de peñas.',
  },
  {
    title: 'Las Mairalesas, Mainates y la Parrilla de Oro',
    category: 'Representación y honores',
    summary:
      'Las mairalesas y mainates representan a los barrios y peñas en cabalgatas y procesiones; la Parrilla de Oro es la máxima distinción municipal inspirada en el martirio del patrón.',
    culturalNote:
      'Ambos forman parte del protocolo previo del prelaurentis y de la imagen oficial de toda la semana.',
  },
  {
    title: 'La Despedida al Santo ("¡Adiós, San Lorenzo, adiós!")',
    category: 'Cierre emocional',
    summary:
      'La noche del 15 de agosto a las 23:30, tras la Cabalgata Fin de Fiestas, la plaza de San Lorenzo se llena de peñistas agitando sus pañoletas al salir el busto del patrón a la puerta de la Basílica.',
    culturalNote:
      'Marca la despedida colectiva entre emoción y nostalgia antes de la traca final de medianoche en la Plaza de Navarra.',
  },
];

export const ROADMAP_BRANCHES: RoadmapBranch[] = [
  {
    branchId: 'Rama 01',
    statusLabel: 'Base actual · Solo informativa',
    title: 'Cimiento documental y lectura accesible',
    scope:
      'Estructura clara sin fricción ni interacciones complejas: cronología real desde el almuerzo del 9 hasta la traca del 15, calendario semanal con horarios reales, peñas, zonas de Huesca y tradiciones.',
    monetizationOrUtility:
      'Utilidad pública inmediata para vecinos, mayores, turistas y jóvenes; valida la arquitectura de datos y el lenguaje local.',
  },
  {
    branchId: 'Rama 02',
    statusLabel: 'Siguiente · Datos dinámicos',
    title: 'Brújula horaria y mapa peatonal de Huesca',
    scope:
      'Vista contextual según la hora real del día ("Qué ocurre ahora en Huesca"), filtros por perfil (familiar, peñista, nocturno) y tiempos a pie entre Plaza de Toros, El Tubo, Parque Universidad y Palacio de Congresos.',
    monetizationOrUtility:
      'Retención diaria durante toda la semana al resolver qué hacer en cada tramo horario sin buscar PDFs dispersos.',
  },
  {
    branchId: 'Rama 03',
    statusLabel: 'Social · Radar de cuadrilla',
    title: 'Estado y ubicación voluntaria entre amigos',
    scope:
      'Check-in sencillo por zonas conocidas ("Almorzando en el centro", "En el Tendido de Sol", "En Plaza de Navarra", "Descansando en casa") pensado para cuando la red móvil se satura.',
    monetizationOrUtility:
      'Efecto red viral entre grupos de 18 a 30 años en Huesca: cada cuadrilla invita a sus amigos para no perderse.',
  },
  {
    branchId: 'Rama 04',
    statusLabel: 'Comunidad · Tiempo real por recinto',
    title: 'Interacción efímera geolocalizada',
    scope:
      'Tablones locales por zona (avisos de salida de charangas, ambiente en El Tubo, punto de encuentro en el Palacio de Congresos) sin ruido de redes genéricas.',
    monetizationOrUtility:
      'Aumenta la frecuencia de apertura durante almuerzos, vermús, corridas y madrugadas con utilidad práctica real.',
  },
  {
    branchId: 'Rama 05',
    statusLabel: 'Sostenibilidad · Monetización local',
    title: 'Alianzas con hostelería, peñas y comercio oscense',
    scope:
      'Espacios destacados para bares de almuerzos del día 9, tapeo en El Tubo y Porches, menús de pollo al chilindrón el 10 de agosto, ventajas para socios de peñas y comercio local.',
    monetizationOrUtility:
      'Ingresos directos B2B locales (hostelería, ocio y comercios de Huesca) y servicios premium opcionales sin frenar el acceso gratuito.',
  },
];
