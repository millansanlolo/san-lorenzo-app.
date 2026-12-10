export interface Edition2026Highlight {
  label: string;
  value: string;
  detail: string;
}

export interface StageProgram2026 {
  stage: string;
  scheduleRule: string;
  entries: {
    date: string;
    lineup: string;
    extra?: string;
  }[];
}

export interface TaurineEvent2026 {
  date: string;
  time: string;
  eventType: string;
  ranch: string;
  lineup: string;
}

export interface DayDetail2026 {
  dateLabel: string;
  title: string;
  items: {
    time: string;
    category: string;
    title: string;
    location: string;
  }[];
}

export interface TrophyAndSport2026 {
  category: string;
  title: string;
  dateAndPlace: string;
  detail: string;
}

export const EDITION_2026_HIGHLIGHTS: Edition2026Highlight[] = [
  {
    label: 'Programa oficial 2026',
    value: '288 actos',
    detail: 'Del domingo 9 al sábado 15 de agosto, precedidos por el Prelaurentis',
  },
  {
    label: 'Pregón y Saludo al Santo',
    value: 'Valeria Corrales',
    detail: 'Pregón y cohete el 9 ago (12:00); Saludo al Santo por Carlos Jalle González (09:00)',
  },
  {
    label: 'Parrilla de Oro y Cartel',
    value: 'Ernesto Escar · Marta Alonso',
    detail: 'Cartel oficial de Marta Alonso (10 jun, Plaza de Navarra) y Parrilla de Oro 2026 a Ernesto Escar (29 jul)',
  },
  {
    label: 'Hito astronómico 2026',
    value: 'Eclipse Total · 12 Ago',
    detail: 'Observación especial en Parque Tecnológico Walqa con el Planetario de Aragón',
  },
];

export const STAGES_2026: StageProgram2026[] = [
  {
    stage: 'Palacio de Congresos (Exterior)',
    scheduleRule: 'Conciertos gratuitos a las 00:15 h · Sesiones DJ de 03:00 a 06:30 h',
    entries: [
      {date: '10 AGO', lineup: 'Fangoria', extra: 'Madrugada: DJ Berni Taberni (03:00–06:30)'},
      {date: '11 AGO', lineup: 'Nil Moliner', extra: 'Madrugada: DJ Javi Morata (03:00–06:30)'},
      {date: '12 AGO', lineup: 'Big Lois', extra: 'Madrugada: DJ Iván Rico & Carlos Pérez (03:00–06:30)'},
      {date: '13 AGO', lineup: 'Nacha Pop', extra: 'Madrugada: DJ Aarón Torres & Coloma (03:00–06:30)'},
      {date: '14 AGO', lineup: 'Andrés Campo', extra: 'Concierto y cierre especial techno hasta las 06:30'},
    ],
  },
  {
    stage: 'Plaza de Navarra',
    scheduleRule: 'Conciertos a las 23:30 h · Sesiones peñistas y DJs',
    entries: [
      {date: '09 AGO', lineup: 'DJ Alberto Andreu & Steve Lagarto (mediodía)', extra: 'Noche: DJ GatoBeat'},
      {date: '10 AGO', lineup: 'Camellos (Huesca en Tránsito · 23:30)', extra: 'Madrugada: DJ Lori Larraz'},
      {date: '11 AGO', lineup: 'Fiesta Ochentera Los 40 Classic (23:30)', extra: 'Madrugada: DJ Apolo White'},
      {date: '12 AGO', lineup: 'Deltó! (Tributo a Extremoduro · 23:30)', extra: 'Madrugada: JVX'},
      {date: '13 AGO', lineup: 'Huesca en Tránsito: Null, Zumo de Lepra y Fongo (23:30)', extra: 'Madrugada: DJ Álex Sodeto'},
      {date: '14 AGO', lineup: 'The Salsa Punk Orkestra (23:30)', extra: 'Madrugada: DJ Latre'},
    ],
  },
  {
    stage: 'Plaza Luis López Allué (El Mercado)',
    scheduleRule: 'Verbenas populares con doble sesión diaria: 20:30 h y 24:00 h',
    entries: [
      {date: '09 AGO', lineup: 'Orquesta Centauro La Grupestra', extra: '20:30 y 24:00'},
      {date: '10 AGO', lineup: 'Orquesta La Fania Perfect', extra: '20:30 y 24:00'},
      {date: '11 AGO', lineup: 'Orquesta Fórmula Show', extra: '20:30 y 24:00 · Fiesta del Comercio a las 09:30'},
      {date: '12 AGO', lineup: 'Orquesta Nueva Alaska', extra: '20:30 y 24:00'},
      {date: '13 AGO', lineup: 'Orquesta Cimarrón', extra: '20:30 y 24:00'},
      {date: '14 AGO', lineup: 'Orquesta Sabor Sabor', extra: '20:30 y 24:00'},
    ],
  },
  {
    stage: 'Plaza General Alsina · XXVI Iberi@huesca.folk',
    scheduleRule: 'Del 9 al 12 de agosto a las 22:30 h · Acceso libre',
    entries: [
      {date: '09 AGO', lineup: 'Mirlos Folk + Dúo Bourry Rouch', extra: 'Folk aragonés y música pirenaica del Couserans'},
      {date: '10 AGO', lineup: 'Berluna + Luna Maquilera', extra: 'Tradición aragonesa mestiza y rondas del norte'},
      {date: '11 AGO', lineup: 'Aulaga Folk + Pere Romaní (trío)', extra: 'Folclore extremeño y acordeón de raíz catalana'},
      {date: '12 AGO', lineup: 'Olga y los Ministriles', extra: 'Homenaje 50 años de la gaita de boto con Banda de Gaitas'},
    ],
  },
  {
    stage: 'Plaza de los Fueros de Aragón (Música Electrónica)',
    scheduleRule: 'Sesiones de electrónica y DJs locales/invitados del 9 al 14 de agosto',
    entries: [
      {date: '09 AGO', lineup: 'Maratón DJs de apertura (11:00–21:00)', extra: 'Erik Romero, Adrián Roche, Rai y Sergio Aguilar (bares de la plaza)'},
      {date: '10–14 AGO', lineup: 'Programación diaria de música electrónica', extra: 'Apolo White, Feel The Beat, PMK, Javi Sánchez y DJs residentes'},
    ],
  },
  {
    stage: 'Parque Miguel Servet, Parque del Encuentro y Parque Universidad',
    scheduleRule: 'Solárium (20:00 h) · Suena la Jota (21:00 h) · Reberde Fest · Fuegos',
    entries: [
      {date: '09–14 AGO', lineup: 'Solárium · Circo y teatro infantil (20:00)', extra: 'Circo Alas (9), Siempre Arriba (10), Trotamundos «Finito infinito» (11), Almozandia «Los Tropezantes» (13)'},
      {date: '13 y 14 AGO', lineup: 'Plaza de la Catedral · Circo nocturno (22:00)', extra: 'Cía. La Banda «Yûgen» (13 ago) y Eunoia Kolektiva «Tenet» (14 ago)'},
      {date: '10–14 AGO', lineup: 'Parque Miguel Servet · Hinchables y Ciclo «Suena la Jota»', extra: 'Hinchables 17:30–19:30 · «Suena la Jota» (21:00 h, 10–14 ago) · Banda de Música (13 ago)'},
      {date: '11 AGO', lineup: 'Parque Universidad · Reberde Fest (19:00)', extra: 'Peña Albahaca Reberde: Ixeya, Radices y Bosnerau'},
      {date: '12 AGO', lineup: 'Parque Universidad · Ciclo de conciertos (19:00)', extra: 'Lyfontan, Diana’s Rats y Dedito Finger'},
      {date: '09–14 AGO', lineup: 'Parque del Encuentro (Perpetuo Socorro) y Parque Universidad', extra: 'Panda meets Aboudikro (Reggae Sound System), Technakio y juegos creativos «De Cartón»'},
      {date: '10 y 13 AGO', lineup: 'Parque Universidad · Fuegos Artificiales', extra: '10 ago (23:30) celebrado · 13 ago (23:00) suspendido por riesgo de incendios en Las Peñas de Riglos'},
    ],
  },
];

export const TAURINE_2026: TaurineEvent2026[] = [
  {
    date: '07 AGO',
    time: '18:30',
    eventType: 'Novillada sin picadores',
    ranch: 'Los Maños',
    lineup: 'Bruno Martínez, Jaime Torija, Asier Abadiano y Diego Tebas',
  },
  {
    date: '08 AGO',
    time: '18:30',
    eventType: 'Concurso Nacional de Recortadores',
    ranch: 'Mollalta',
    lineup: 'Especialistas nacionales en suerte de recortes, quiebros y saltos',
  },
  {
    date: '09 AGO',
    time: '18:30',
    eventType: 'Becerrada de las Peñas y Casta Aragonesa',
    ranch: 'Ganadería aragonesa',
    lineup: 'Participación de las Peñas Recreativas Oscenses y suelta de vacas',
  },
  {
    date: '10 AGO',
    time: '18:30',
    eventType: '1.ª Corrida de la Feria de la Albahaca',
    ranch: 'El Torero',
    lineup: 'El Fandi, Tomás Rufo y Marco Pérez',
  },
  {
    date: '11 AGO',
    time: '18:30',
    eventType: '2.ª Corrida de la Feria de la Albahaca',
    ranch: 'El Pilar',
    lineup: 'Alejandro Talavante, Emilio de Justo y Aarón Palacio',
  },
  {
    date: '12 AGO',
    time: '18:30',
    eventType: '3.ª Corrida de la Feria de la Albahaca',
    ranch: 'Luis Algarra',
    lineup: 'Sebastián Castella, Andrés Roca Rey y Cristiano Torres',
  },
  {
    date: '13 AGO',
    time: '18:30',
    eventType: '4.ª Corrida · Regreso tras 13 años',
    ranch: 'Victorino Martín',
    lineup: 'El Cid, Manuel Escribano y Morenito de Aranda',
  },
  {
    date: '14 AGO',
    time: '18:30',
    eventType: 'Corrida de Rejones',
    ranch: 'Luis Albarrán',
    lineup: 'Leonardo Hernández, Lea Vicens y Sergio Pérez de Gregorio',
  },
];

export const COMPLETE_2026_SCHEDULE: DayDetail2026[] = [
  {
    dateLabel: 'DOM 09 AGO',
    title: 'Almuerzo Laurentino, Pregón de Valeria Corrales y Chupinazo',
    items: [
      {time: '08:00', category: 'Costumbre', title: 'Almuerzo popular del Día 9 en bares, peñas y cuadrillas', location: 'El Tubo, El Coso y Centro'},
      {time: '09:00', category: 'Tradición', title: 'Saludo al Santo y primera pañoleta por Carlos Jalle González · «El nueve a las nueve»', location: 'Plaza de San Lorenzo y Salesianos'},
      {time: '10:15', category: 'Institucional', title: 'Izado de las banderas de España y Francia con himnos', location: 'Plaza de la Catedral'},
      {time: '11:00', category: 'Electrónica', title: 'Sesión DJs de apertura (Erik Romero, Adrián Roche, Rai y Sergio Aguilar · hasta 21:00)', location: 'Plaza de los Fueros de Aragón'},
      {time: '12:00', category: 'Chupinazo', title: 'Lectura del pregón y lanzamiento del cohete por Valeria Corrales (junto a Lorena Orduna y Nuria Mur)', location: 'Balcón del Ayuntamiento (pantalla gigante en Plaza de Navarra)'},
      {time: '12:15', category: 'Cabalgata', title: 'Cabalgata del Pregón con Batucada Sambalá, charangas de peñas y Sonido 54', location: 'Centro de Huesca'},
      {time: '12:30', category: 'Música', title: 'Sesión DJ Alberto Andreu & Steve Lagarto', location: 'Plaza de Navarra'},
      {time: '17:00', category: 'Peñas', title: 'Salida de charangas y pasacalles hacia el coso taurino', location: 'Plaza de Navarra → Plaza de Toros'},
      {time: '17:30', category: 'Infantil', title: 'Parque infantil de hinchables', location: 'Parque Miguel Servet'},
      {time: '18:30', category: 'Toros', title: 'Becerrada de las Peñas y Casta Aragonesa', location: 'Plaza de Toros'},
      {time: '19:00', category: 'Tradición', title: 'Salida inaugural de Gigantes, Cabezudos y Caballicos (Gaiters de Tierra Plana)', location: 'Plaza de la Catedral → Casco Histórico'},
      {time: '20:00', category: 'Infantil', title: 'Espectáculo familiar «Circo Alas»', location: 'Solárium (Parque Miguel Servet)'},
      {time: '20:30', category: 'Verbena', title: 'Orquesta Centauro La Grupestra (pases 20:30 y 24:00)', location: 'Plaza Luis López Allué'},
      {time: '21:00', category: 'Religioso', title: 'Solemnes Completas (Coral Oscense, Ars Musicae y Orquesta de Cámara)', location: 'Basílica de San Lorenzo'},
      {time: '21:00', category: 'Folclore', title: 'Ronda Jotera de los Balcones (Grupo Folclórico Roldán del Altoaragón)', location: 'Plaza de Navarra y calles del centro'},
      {time: '22:30', category: 'Folk', title: 'XXVI Iberi@huesca.folk: Mirlos Folk + Dúo Bourry Rouch', location: 'Plaza General Alsina'},
      {time: 'Noche', category: 'Música', title: 'Sesión nocturna con DJ GatoBeat', location: 'Plaza de Navarra'},
    ],
  },
  {
    dateLabel: 'LUN 10 AGO',
    title: 'Día Grande de San Lorenzo: Danzantes, Procesión y Fangoria',
    items: [
      {time: '07:00', category: 'Religioso', title: 'Rosario de la Aurora en honor al patrón', location: 'Basílica de San Lorenzo'},
      {time: '08:00', category: 'Tradición', title: 'Reparto tradicional de albahaca fresca al repique de campanas', location: 'Coso Bajo y calles del centro'},
      {time: '08:30', category: 'Folclore', title: 'Primera actuación de los Danzantes de Huesca con la Banda de Música', location: 'Plaza de San Lorenzo'},
      {time: '09:00', category: 'Tradición', title: 'Salida de Gigantes y Cabezudos desde el Ayuntamiento (actuación 12:45 en Catedral)', location: 'Ayuntamiento → Plaza de la Catedral'},
      {time: '09:15', category: 'Religioso', title: 'Solemne Procesión con el busto-relicario del patrón hacia la Catedral', location: 'Casco Histórico'},
      {time: '10:30', category: 'Religioso', title: 'Misa Pontifical presidida por el Obispo (Coral Oscense, Ars Nova y Ars Musicae)', location: 'Basílica de San Lorenzo'},
      {time: '11:00', category: 'Infantil', title: 'Gran Parque Infantil de Hinchables (sesión de 11:00–14:00 y tarde 17:30–19:30)', location: 'Barrio de Santiago (C/ Santo Cristo de los Milagros)'},
      {time: '14:00', category: 'Gastronomía', title: 'Comida tradicional oscense de pollo al chilindrón', location: 'Hogares y restaurantes'},
      {time: '18:30', category: 'Toros', title: 'Corrida de El Torero: El Fandi (2 orejas) y Marco Pérez (2 orejas), por la puerta grande', location: 'Plaza de Toros'},
      {time: '20:00', category: 'Infantil', title: 'Espectáculo «Siempre Arriba»', location: 'Solárium (Parque Miguel Servet)'},
      {time: '20:30', category: 'Verbena', title: 'Orquesta La Fania Perfect (pases 20:30 y 24:00)', location: 'Plaza Luis López Allué'},
      {time: '21:00', category: 'Folclore', title: 'Ciclo «Suena la Jota»', location: 'Parque Miguel Servet'},
      {time: '22:30', category: 'Folk', title: 'XXVI Iberi@huesca.folk: Berluna + Luna Maquilera', location: 'Plaza General Alsina'},
      {time: '23:30', category: 'Pirotecnia', title: 'Primer castillo de fuegos artificiales', location: 'Parque Universidad'},
      {time: '23:30', category: 'Música', title: 'Camellos (Huesca en Tránsito) + DJ Lori Larraz', location: 'Plaza de Navarra'},
      {time: '00:15', category: 'Concierto', title: 'Fangoria + madrugada con DJ Berni Taberni (03:00–06:30)', location: 'Palacio de Congresos (Exterior)'},
    ],
  },
  {
    dateLabel: 'MAR 11 AGO',
    title: 'Día de la Cofradía, Fiesta del Comercio, Reberde Fest y Nil Moliner',
    items: [
      {time: '08:00', category: 'Toros', title: 'Suelta de vaquillas matinales con la charanga de la Peña Zoiti', location: 'Plaza de Toros'},
      {time: '09:30', category: 'Comercio', title: 'Fiesta del Comercio Oscense, apertura del barril y Danzantes con la Banda de Música', location: 'Plaza Luis López Allué'},
      {time: '11:00', category: 'Religioso', title: 'Misa de la Cofradía de San Lorenzo con la Agrupación Folclórica Santa Cecilia', location: 'Basílica de San Lorenzo'},
      {time: '11:00', category: 'Deporte', title: 'Gran Simultánea de Ajedrez San Lorenzo (11:00–13:00, Club Jaque) e hinchables en La Encarnación (11:00–14:00 y 17:30–19:30)', location: 'Parque Miguel Servet y La Encarnación'},
      {time: '11:45', category: 'Folclore', title: 'Actuaciones sociales de los Danzantes (11:45 Rey Ardid · 12:30 Cruz Blanca)', location: 'Residencias de Huesca'},
      {time: '12:00', category: 'Peñas', title: 'Mañanas peñistas (Zoiti, La Parrilla y Los Que Faltaban), Ronda Parrillera (Toño Julve) y charangas (Pintakoda, Os Mozés, La Unión, Plin Floid)', location: 'Plaza de Navarra y San Lorenzo'},
      {time: '18:30', category: 'Toros', title: 'Corrida de El Pilar: Talavante, Emilio de Justo y puerta grande de Aarón Palacio (2 orejas)', location: 'Plaza de Toros'},
      {time: '19:00', category: 'Festival', title: 'Reberde Fest (Peña Albahaca Reberde): Ixeya, Radices y Bosnerau', location: 'Parque Universidad'},
      {time: '20:00', category: 'Infantil', title: 'Trotamundos: «Finito infinito»', location: 'Solárium (Parque Miguel Servet)'},
      {time: '20:30', category: 'Verbena', title: 'Orquesta Fórmula Show (pases 20:30 y 24:00)', location: 'Plaza Luis López Allué'},
      {time: '21:00', category: 'Folclore', title: 'Ciclo «Suena la Jota»', location: 'Parque Miguel Servet'},
      {time: '22:30', category: 'Folk', title: 'XXVI Iberi@huesca.folk: Aulaga Folk + Pere Romaní (trío)', location: 'Plaza General Alsina'},
      {time: '23:30', category: 'Música', title: 'Fiesta Los 40 Classic + DJ Apolo White', location: 'Plaza de Navarra'},
      {time: '00:15', category: 'Concierto', title: 'Nil Moliner + madrugada con DJ Javi Morata (03:00–06:30)', location: 'Palacio de Congresos (Exterior)'},
    ],
  },
  {
    dateLabel: 'MIÉ 12 AGO',
    title: 'Presentación Infantil, Eclipse Total de Sol, Roca Rey y Big Lois',
    items: [
      {time: '08:00', category: 'Toros', title: 'Vaquillas matinales en la Plaza de Toros', location: 'Plaza de Toros'},
      {time: '11:45', category: 'Tradición', title: 'Presentación tradicional de los niños y niñas ante San Lorenzo', location: 'Basílica de San Lorenzo'},
      {time: '12:00', category: 'Barrios', title: 'Gigantes y Cabezudos (12:00–13:30: Dr. Artero, Av. Paz, Las Flores y Plaza Cervantes) + hinchables', location: 'María Auxiliadora y Santiago'},
      {time: 'Día', category: 'Astronomía', title: 'Eclipse Total de Sol: observación guiada y pantallas en directo', location: 'Parque Tecnológico Walqa / Planetario'},
      {time: '18:30', category: 'Toros', title: 'Corrida de Luis Algarra: Castella y puerta grande de Roca Rey y Cristiano Torres', location: 'Plaza de Toros'},
      {time: '19:00', category: 'Música', title: 'Ciclo de conciertos: Lyfontan, Diana’s Rats y Dedito Finger', location: 'Parque Universidad'},
      {time: '19:00', category: 'Inclusión', title: 'Feria Inclusiva sin ruido ni luces intensas (19:00–20:30)', location: 'Recinto Ferial'},
      {time: '20:30', category: 'Verbena', title: 'Orquesta Nueva Alaska (pases 20:30 y 24:00)', location: 'Plaza Luis López Allué'},
      {time: '21:00', category: 'Folclore', title: 'Ciclo «Suena la Jota»', location: 'Parque Miguel Servet'},
      {time: '22:30', category: 'Folk', title: 'Clausura Iberi@huesca.folk: Olga y los Ministriles (50 años gaita de boto)', location: 'Plaza General Alsina'},
      {time: '23:30', category: 'Música', title: 'Deltó! (Tributo a Extremoduro) + JVX', location: 'Plaza de Navarra'},
      {time: '00:15', category: 'Concierto', title: 'Big Lois + madrugada con DJ Iván Rico & Carlos Pérez (03:00–06:30)', location: 'Palacio de Congresos (Exterior)'},
    ],
  },
  {
    dateLabel: 'JUE 13 AGO',
    title: 'Encierro Infantil, Victorino Martín, Circo en Catedral y Nacha Pop',
    items: [
      {time: '07:30', category: 'Peñas', title: 'Pasacalles matinales de las peñas hacia el coso taurino', location: 'Centro → Plaza de Toros'},
      {time: '08:00', category: 'Toros', title: 'Suelta de vaquillas matinales amenizada por charangas', location: 'Plaza de Toros'},
      {time: '11:00', category: 'Infantil', title: 'Encierro infantil con minibueyes y carretones + parques refrescantes (Martínez de Velasco)', location: 'Plaza de San Lorenzo → Plaza de Toros'},
      {time: '18:30', category: 'Toros', title: 'Regreso de Victorino Martín: El Cid, Escribano y Morenito de Aranda (puerta grande con el ganadero)', location: 'Plaza de Toros'},
      {time: '19:00', category: 'Inclusión', title: 'Segunda franja de Feria Inclusiva (19:00–20:30)', location: 'Recinto Ferial'},
      {time: '20:00', category: 'Infantil', title: 'Almozandia Teatro «Los Tropezantes» + concierto de la Banda de Música de Huesca', location: 'Solárium (Parque Miguel Servet)'},
      {time: '20:30', category: 'Verbena', title: 'Orquesta Cimarrón (pases 20:30 y 24:00)', location: 'Plaza Luis López Allué'},
      {time: '21:00', category: 'Folclore', title: 'Ciclo «Suena la Jota»', location: 'Parque Miguel Servet'},
      {time: '22:00', category: 'Circo', title: 'Compañía La Banda: «Yûgen»', location: 'Plaza de la Catedral'},
      {time: '23:00', category: 'Pirotecnia', title: 'Segunda colección de fuegos artificiales (suspendida por riesgo de incendios en Las Peñas de Riglos)', location: 'Parque Universidad (Suspendido)'},
      {time: '23:30', category: 'Música', title: 'Huesca en Tránsito: Null, Zumo de Lepra y Fongo + DJ Álex Sodeto', location: 'Plaza de Navarra'},
      {time: '00:15', category: 'Concierto', title: 'Nacha Pop + madrugada con DJ Aarón Torres & Coloma (03:00–06:30)', location: 'Palacio de Congresos (Exterior)'},
    ],
  },
  {
    dateLabel: 'VIE 14 AGO',
    title: 'Barrios, Gaiteros, Rejones, Circo en Catedral y Andrés Campo',
    items: [
      {time: '12:00', category: 'Barrios', title: 'Gigantes, Cabezudos y Caballicos con gaiteros (12:00–13:30: Av. Danzantes, Santa Clara y Plaza San Antonio) + hinchables de agua', location: 'Santo Domingo, San Martín y San Lorenzo'},
      {time: '18:30', category: 'Toros', title: 'Corrida de rejones (Luis Albarrán): Leonardo Hernández, Lea Vicens y Sergio Pérez de Gregorio', location: 'Plaza de Toros'},
      {time: '19:00', category: 'Folclore', title: 'XIII Trobada de Gaiteros de Aragón (salidas simultáneas → 19:30 Las Cuatro Esquinas → Basílica; cierre conjunto 00:30)', location: 'Coso Alto/Bajo, Catedral, San Antonio → Basílica'},
      {time: '20:00', category: 'Infantil', title: 'Animación familiar y juegos creativos en parques', location: 'Parque Miguel Servet y Encuentro'},
      {time: '20:30', category: 'Verbena', title: 'Orquesta Sabor Sabor (pases 20:30 y 24:00)', location: 'Plaza Luis López Allué'},
      {time: '21:00', category: 'Folclore', title: 'Clausura del ciclo «Suena la Jota»', location: 'Parque Miguel Servet'},
      {time: '22:00', category: 'Circo', title: 'Eunoia Kolektiva: «Tenet»', location: 'Plaza de la Catedral'},
      {time: '23:30', category: 'Música', title: 'The Salsa Punk Orkestra + DJ Latre', location: 'Plaza de Navarra'},
      {time: '00:15', category: 'Concierto', title: 'Andrés Campo (concierto y cierre techno hasta las 06:30)', location: 'Palacio de Congresos (Exterior)'},
    ],
  },
  {
    dateLabel: 'SÁB 15 AGO',
    title: 'Mayores, Ciclismo, Ofrenda de Flores y Despedida al Santo',
    items: [
      {time: '07:30', category: 'Peñas', title: 'Últimos pasacalles matinales rumbo al coso taurino', location: 'Centro → Plaza de Toros'},
      {time: '08:00', category: 'Toros', title: 'Última suelta de vaquillas con la charanga de la Peña Los 30', location: 'Plaza de Toros'},
      {time: '09:30', category: 'Social / Deporte', title: 'Homenaje a Mayores (migas, melón y Eliseo Pérez «Sein»; misas 10:00, 12:00 y 20:00) · LXXIII Gran Premio Ciclismo (Beñat Garaiar) y III femenina (Nafosat Kozieva)', location: 'Palacio de Congresos y Av. Monreal'},
      {time: '17:30', category: 'Infantil', title: 'Última jornada de hinchables refrescantes (17:30–19:30)', location: 'Parque San Martín y La Encarnación'},
      {time: '19:00', category: 'Tradición', title: 'Solemne Ofrenda de Flores y Frutos a San Lorenzo (Danzantes de Huesca y Apiés, Banda de Música)', location: 'Av. Monreal → Coso → Basílica'},
      {time: '22:45', category: 'Cabalgata', title: 'Cabalgata Fin de Fiestas con las peñas recreativas y mairalesas', location: 'Plaza Santo Domingo → San Lorenzo'},
      {time: '23:30', category: 'Cierre', title: 'Despedida al Santo («¡Adiós, San Lorenzo, adiós!») con las pañoletas en alto', location: 'Plaza de San Lorenzo'},
      {time: '00:00', category: 'Pirotecnia', title: 'Traca final de fiestas (fuegos de clausura suprimidos en solidaridad por los incendios)', location: 'Plaza de Navarra'},
    ],
  },
];

export const TROPHIES_AND_SPORTS_2026: TrophyAndSport2026[] = [
  {
    category: 'Taurino · XXXV Albahaca de Plata',
    title: 'Aarón Palacio, Triunfador y Mejor Torero',
    dateAndPlace: '11 ago · Plaza de Toros',
    detail: 'Dos orejas y puerta grande con toros de El Pilar. Juan Sierra ganó Mejor Subalterno y Mejor Par de Banderillas.',
  },
  {
    category: 'Taurino · Hierro y Faena',
    title: 'Victorino Martín, El Cid y Manuel Escribano',
    dateAndPlace: '13 ago · Plaza de Toros',
    detail: 'Victorino Martín fue Mejor Ganadería y «Milhebras» Mejor Toro; El Cid logró Mejor Faena; Manuel Escribano recibió Mejor Estocada y Premio Extraordinario Albahaca de Plata.',
  },
  {
    category: 'Taurino · Cuadrillas',
    title: 'Manuel José Bernal (Mejor Picador)',
    dateAndPlace: '12 ago · Plaza de Toros',
    detail: 'Premiado por su puyazo al primer toro de Luis Algarra en la tarde de puerta grande de Roca Rey y Cristiano Torres.',
  },
  {
    category: 'Ciclismo · Av. Monreal',
    title: 'LXXIII Gran Premio Masculino y III Femenino',
    dateAndPlace: '15 ago · Circuito 2,4 km',
    detail: 'Victorias de Beñat Garaiar (72 km, élite/sub-23) y Nafosat Kozieva (36 km, féminas), con Luca Riverola como mejor corredor local.',
  },
  {
    category: 'Deportes tradicionales',
    title: 'Ajedrez, Frontenis, Petanca y Tiro con Arco',
    dateAndPlace: 'Pórtico y 11 ago · Varias sedes',
    detail: 'XXXVI Open Internacional de Ajedrez y Simultánea (Parque Miguel Servet), XXXV Open de Frontenis (San Jorge), XXIX Trofeo Petanca (Plaza Europa) y XXXVI Tiro con Arco.',
  },
  {
    category: 'Infantil en barrios',
    title: 'Hinchables refrescantes y juegos «De Cartón»',
    dateAndPlace: '09–15 ago · 4 grandes barrios',
    detail: 'Despliegue matinal y de tarde en La Encarnación (Av. Martínez de Velasco), Santiago, María Auxiliadora (Emilio Miravé) y Parque San Martín.',
  },
];

export const CULTURE_SERVICES_2026: TrophyAndSport2026[] = [
  {
    category: 'Exposición · Centro Cultural M. Benito Moliner',
    title: '«Todos fuimos niños», de Víctor Ibáñez',
    dateAndPlace: '09 jul – 30 ago · Sala 1 (Antiguo Matadero)',
    detail: '70 fotografías impresas y cerca de 200 archivos proyectados sobre la infancia cotidiana y festiva de Huesca entre finales de los 80 y los 90.',
  },
  {
    category: 'Recinto Ferial · 16.383 m²',
    title: '30 atracciones, 17 casetas y Feria Inclusiva',
    dateAndPlace: '09–16 ago · Junto al Palacio de Congresos',
    detail: '17 atracciones infantiles y 13 de adultos —con el estreno en España de «Inverter 360 The King»—, 12 puestos de hostelería y franja inclusiva sin ruido el 12 y 13 ago (19:00–20:30).',
  },
  {
    category: 'Prevención y movilidad urbana',
    title: 'Punto Violeta, «¿Preguntas por Ángela?» y BúhoBus',
    dateAndPlace: '09–15 ago · Plaza Concepción Arenal y red Avanza',
    detail: 'Atención psicológica en el Punto Violeta (9 ago 12:30–23:59; 10, 11 y 15 ago 00:00–05:00), servicio nocturno BúhoBus Laurentino y desvíos señalizados en Coso y Navarra.',
  },
  {
    category: 'Patrimonio y escena local',
    title: 'LVI Certamen de Indumentaria, El Tubo y salas',
    dateAndPlace: '15 ago (Ofrenda) · El Tubo, Bendita Ruina y El Veintiuno',
    detail: 'Valoración del traje popular aragonés durante la Ofrenda de Flores y Frutos junto al circuito de almuerzos, vermús y salas independientes del centro oscense.',
  },
];

