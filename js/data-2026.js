// Archivo histórico de la edición 2026 — transcrito tal cual del texto que
// pegó el usuario (fuente: una web no oficial, "ai.studio"). NO es el
// programa de 2027: nombres de artistas, toreros, ganaderías y horarios
// exactos son de la edición ya celebrada y se guardan aquí solo para poder
// ver cómo se vería la app llena de datos reales. Cada hito lleva "orden"
// (minutos desde las 00:00 del día, +1440 si cae de madrugada del día
// siguiente) para poder ordenarlos aunque la hora original sea un texto
// como "Tarde" o "Noche".

export const PRELAURENTIS_2026 = [
  { fecha: '24 jul – 7 ago', titulo: 'Ruta de tapas y menús de Pollo al Chilindrón', lugar: 'Hostelería de Huesca', texto: 'Propuestas gastronómicas previas en bares y restaurantes oscenses dedicadas al plato emblemático laurentino.' },
  { fecha: '25 jul · 23:30', titulo: 'Arranque del Prelaurentis: Fundadores Manacor', lugar: 'Plaza Luis López Allué', texto: 'Concierto inaugural de la antesala festiva en el centro de Huesca (patrocinado por Caja Rural de Aragón).' },
  { fecha: '29 jul', titulo: 'Entrega de la Parrilla de Oro 2026', lugar: 'Patio del Museo de Huesca', texto: 'Reconocimiento a Ernesto Escar Monaj tras 38 años como jefe de Protocolo municipal.' },
  { fecha: '30 jul · 20:30', titulo: 'La Ronda de Boltaña (Fundación Anselmo Pié Sopena)', lugar: 'Teatro Olimpia', texto: 'Debut en solitario de la formación altoaragonesa en el Teatro Olimpia, con entradas agotadas.' },
  { fecha: '31 jul', titulo: 'Green Friday e Imposición de Bandas a las Mairalesas', lugar: 'Plaza Luis López Allué (El Mercado)', texto: 'Protagonizado por los joteros Regina Trigo y Óscar Badías, con concierto de Picoco’s Band y DJ Álex Curreya.' },
  { fecha: '1 ago', titulo: 'Grand Prix de las Peñas y Huesca en Tránsito', lugar: 'Plaza de Toros y Plaza Luis López Allué', texto: 'Pruebas populares entre las peñas recreativas y actuaciones de Sinbâ, Los Pipelines y Salas DJ.' },
  { fecha: '2 ago · 19:30', titulo: '«Emociones de nuestra tierra» (Toño Julve y Emociones a la Carta)', lugar: 'Teatro Olimpia', texto: 'Recorrido musical aragonés con ocho músicos, seis cantantes y homenaje a los 50 años de jota de Susana Raya.' },
  { fecha: '1–8 ago', titulo: 'Pórtico Laurentino: cultura, ensayos y deporte', lugar: 'Cuna de San Lorenzo, Plaza Europa y San Jorge', texto: 'Ensayos de Danzantes y Gigantes, Homenaje a la Cuna, pan de San Lorenzo, XXXVI Open Internacional de Ajedrez (1 ago), XXIX Petanca, XXXV Frontenis (2–3 ago) y Tiro con Arco.' },
  { fecha: '3 ago', titulo: 'Convocatoria «Ven a bailar la Jota de San Lorenzo»', lugar: 'Huesca', texto: 'Encuentro popular de apoyo a la candidatura de la jota aragonesa como Patrimonio de la UNESCO.' },
  { fecha: '7 ago · 18:30', titulo: 'Novillada sin picadores (V Trofeo San Lorenzo)', lugar: 'Plaza de Toros de Huesca', texto: 'Reses de Los Maños para Bruno Martínez, Jaime Torija, Asier Abadiano y Diego Tebas.' },
  { fecha: '8 ago · 18:30', titulo: 'Concurso Nacional de Recortadores', lugar: 'Plaza de Toros de Huesca', texto: 'Toros de Mollalta con especialistas nacionales del recorte.' },
];

export const FERIA_TAURINA_2026 = [
  { fecha: '07 ago · 18:30', festejo: 'Novillada sin picadores', ganaderia: 'Los Maños', cartel: 'Bruno Martínez, Jaime Torija, Asier Abadiano y Diego Tebas' },
  { fecha: '08 ago · 18:30', festejo: 'Concurso Nacional de Recortadores', ganaderia: 'Mollalta', cartel: 'Especialistas nacionales en suerte de recortes, quiebros y saltos' },
  { fecha: '09 ago · 18:30', festejo: 'Becerrada de las Peñas y Casta Aragonesa', ganaderia: 'Ganadería aragonesa', cartel: 'Peñas Recreativas Oscenses, suelta de vacas' },
  { fecha: '10 ago · 18:30', festejo: '1.ª Corrida de la Feria de la Albahaca', ganaderia: 'El Torero', cartel: 'El Fandi, Tomás Rufo y Marco Pérez' },
  { fecha: '11 ago · 18:30', festejo: '2.ª Corrida de la Feria de la Albahaca', ganaderia: 'El Pilar', cartel: 'Alejandro Talavante, Emilio de Justo y Aarón Palacio' },
  { fecha: '12 ago · 18:30', festejo: '3.ª Corrida de la Feria de la Albahaca', ganaderia: 'Luis Algarra', cartel: 'Sebastián Castella, Andrés Roca Rey y Cristiano Torres' },
  { fecha: '13 ago · 18:30', festejo: '4.ª Corrida — regreso tras 13 años', ganaderia: 'Victorino Martín', cartel: 'El Cid, Manuel Escribano y Morenito de Aranda' },
  { fecha: '14 ago · 18:30', festejo: 'Corrida de Rejones', ganaderia: 'Luis Albarrán', cartel: 'Leonardo Hernández, Lea Vicens y Sergio Pérez de Gregorio' },
];

export const ESCENARIOS_2026 = [
  { nombre: 'Palacio de Congresos (exterior)', horario: 'Conciertos 00:15 h · DJ de madrugada 03:00–06:30 h', dias: '10 Fangoria · 11 Nil Moliner · 12 Big Lois · 13 Nacha Pop · 14 Andrés Campo (cierre techno)' },
  { nombre: 'Plaza de Navarra', horario: 'Conciertos 23:30 h + sesiones peñistas y DJ', dias: '9 GatoBeat · 10 Camellos · 11 Fiesta Ochentera Los 40 Classic · 12 Deltó! (tributo a Extremoduro) · 13 Huesca en Tránsito (Null, Zumo de Lepra, Fongo) · 14 The Salsa Punk Orkestra' },
  { nombre: 'Plaza Luis López Allué (El Mercado)', horario: 'Verbenas populares, doble sesión 20:30 y 24:00 h', dias: '9 Centauro La Grupestra · 10 La Fania Perfect · 11 Fórmula Show (+ Fiesta del Comercio 09:30) · 12 Nueva Alaska · 13 Cimarrón · 14 Sabor Sabor' },
  { nombre: 'Plaza General Alsina — XXVI Iberi@huesca.folk', horario: '9–12 ago, 22:30 h, acceso libre', dias: '9 Mirlos Folk + Dúo Bourry Rouch · 10 Berluna + Luna Maquilera · 11 Aulaga Folk + Pere Romaní · 12 Olga y los Ministriles (homenaje 50 años gaita de boto)' },
  { nombre: 'Plaza de los Fueros de Aragón (electrónica)', horario: '9–14 ago', dias: '9 maratón de apertura (Erik Romero, Adrián Roche, Rai, Sergio Aguilar) · 10–14 programación diaria (Apolo White, Feel The Beat, PMK, Javi Sánchez y residentes)' },
  { nombre: 'Parques (Miguel Servet, del Encuentro, Universidad)', horario: 'Solárium 20:00 h · Suena la Jota 21:00 h · circo nocturno 22:00 h', dias: 'Circo y teatro infantil 9–13 · Reberde Fest 11 (19:00) · ciclo de conciertos 12 · fuegos 10 (celebrado) y 13 (suspendido por riesgo de incendios)' },
];

function h(hora, categoria, texto, lugar, orden, estado = 'confirmado') {
  return { hora, categoria, texto, lugar, orden, estado };
}

export const DIAS_2026 = [
  {
    fecha: '09', titulo: 'Almuerzo Laurentino, Pregón de Valeria Corrales y Chupinazo', subtitulo: '17 actos',
    hitos: [
      h('08:00', 'costumbre', 'Almuerzo popular del Día 9 en bares, peñas y cuadrillas', 'El Tubo, El Coso y Centro', 480),
      h('09:00', 'tradicion', 'Saludo al Santo y primera pañoleta por Carlos Jalle González · «El nueve a las nueve»', 'Plaza de San Lorenzo y Salesianos', 540),
      h('10:15', 'institucional', 'Izado de las banderas de España y Francia con himnos', 'Plaza de la Catedral', 615),
      h('11:00', 'electronica', 'Sesión DJs de apertura (Erik Romero, Adrián Roche, Rai y Sergio Aguilar · hasta 21:00)', 'Plaza de los Fueros de Aragón', 660),
      h('12:00', 'chupinazo', 'Lectura del pregón y lanzamiento del cohete por Valeria Corrales (junto a Lorena Orduna y Nuria Mur)', 'Balcón del Ayuntamiento (pantalla gigante en Plaza de Navarra)', 720),
      h('12:15', 'cabalgata', 'Cabalgata del Pregón con Batucada Sambalá, charangas de peñas y Sonido 54', 'Centro de Huesca', 735),
      h('12:30', 'musica', 'Sesión DJ Alberto Andreu & Steve Lagarto', 'Plaza de Navarra', 750),
      h('17:00', 'penas', 'Salida de charangas y pasacalles hacia el coso taurino', 'Plaza de Navarra → Plaza de Toros', 1020),
      h('17:30', 'infantil', 'Parque infantil de hinchables', 'Parque Miguel Servet', 1050),
      h('18:30', 'toros', 'Becerrada de las Peñas y Casta Aragonesa', 'Plaza de Toros', 1110),
      h('19:00', 'tradicion', 'Salida inaugural de Gigantes, Cabezudos y Caballicos (Gaiters de Tierra Plana)', 'Plaza de la Catedral → Casco Histórico', 1140),
      h('20:00', 'infantil', 'Espectáculo familiar «Circo Alas»', 'Solárium (Parque Miguel Servet)', 1200),
      h('20:30', 'verbena', 'Orquesta Centauro La Grupestra (pases 20:30 y 24:00)', 'Plaza Luis López Allué', 1230),
      h('21:00', 'religioso', 'Solemnes Completas (Coral Oscense, Ars Musicae y Orquesta de Cámara)', 'Basílica de San Lorenzo', 1260),
      h('21:00', 'folclore', 'Ronda Jotera de los Balcones (Grupo Folclórico Roldán del Altoaragón)', 'Plaza de Navarra y calles del centro', 1260),
      h('22:30', 'folk', 'XXVI Iberi@huesca.folk: Mirlos Folk + Dúo Bourry Rouch', 'Plaza General Alsina', 1350),
      h('Noche', 'musica', 'Sesión nocturna con DJ GatoBeat', 'Plaza de Navarra', 1410),
    ],
  },
  {
    fecha: '10', titulo: 'Día Grande: Danzantes, Procesión y Fangoria', subtitulo: '16 actos',
    hitos: [
      h('07:00', 'religioso', 'Rosario de la Aurora en honor al patrón', 'Basílica de San Lorenzo', 420),
      h('08:00', 'tradicion', 'Reparto tradicional de albahaca fresca al repique de campanas', 'Coso Bajo y calles del centro', 480),
      h('08:30', 'folclore', 'Primera actuación de los Danzantes de Huesca con la Banda de Música', 'Plaza de San Lorenzo', 510),
      h('09:00', 'tradicion', 'Salida de Gigantes y Cabezudos desde el Ayuntamiento (actuación 12:45 en Catedral)', 'Ayuntamiento → Plaza de la Catedral', 540),
      h('09:15', 'religioso', 'Solemne Procesión con el busto-relicario del patrón hacia la Catedral', 'Casco Histórico', 555),
      h('10:30', 'religioso', 'Misa Pontifical presidida por el Obispo (Coral Oscense, Ars Nova y Ars Musicae)', 'Basílica de San Lorenzo', 630),
      h('11:00', 'infantil', 'Gran Parque Infantil de Hinchables (11:00–14:00 y tarde 17:30–19:30)', 'Barrio de Santiago (C/ Santo Cristo de los Milagros)', 660),
      h('14:00', 'gastronomia', 'Comida tradicional oscense de pollo al chilindrón', 'Hogares y restaurantes', 840),
      h('18:30', 'toros', 'Corrida de El Torero: El Fandi (2 orejas) y Marco Pérez (2 orejas), puerta grande', 'Plaza de Toros', 1110),
      h('20:00', 'infantil', 'Espectáculo «Siempre Arriba»', 'Solárium (Parque Miguel Servet)', 1200),
      h('20:30', 'verbena', 'Orquesta La Fania Perfect (pases 20:30 y 24:00)', 'Plaza Luis López Allué', 1230),
      h('21:00', 'folclore', 'Ciclo «Suena la Jota»', 'Parque Miguel Servet', 1260),
      h('22:30', 'folk', 'XXVI Iberi@huesca.folk: Berluna + Luna Maquilera', 'Plaza General Alsina', 1350),
      h('23:30', 'pirotecnia', 'Primer castillo de fuegos artificiales', 'Parque Universidad', 1410),
      h('23:30', 'musica', 'Camellos (Huesca en Tránsito) + DJ Lori Larraz', 'Plaza de Navarra', 1410),
      h('00:15', 'concierto', 'Fangoria + madrugada con DJ Berni Taberni (03:00–06:30)', 'Palacio de Congresos (exterior)', 1455),
    ],
  },
  {
    fecha: '11', titulo: 'Día de la Cofradía, Fiesta del Comercio, Reberde Fest y Nil Moliner', subtitulo: '14 actos',
    hitos: [
      h('08:00', 'toros', 'Suelta de vaquillas matinales con la charanga de la Peña Zoiti', 'Plaza de Toros', 480),
      h('09:30', 'comercio', 'Fiesta del Comercio Oscense, apertura del barril y Danzantes con la Banda de Música', 'Plaza Luis López Allué', 570),
      h('11:00', 'religioso', 'Misa de la Cofradía de San Lorenzo con la Agrupación Folclórica Santa Cecilia', 'Basílica de San Lorenzo', 660),
      h('11:45', 'folclore', 'Actuaciones sociales de los Danzantes (11:45 Rey Ardid · 12:30 Cruz Blanca)', 'Residencias de Huesca', 705),
      h('12:00', 'penas', 'Mañanas peñistas (Zoiti, La Parrilla y Los Que Faltaban), Ronda Parrillera y charangas', 'Plaza de Navarra y San Lorenzo', 720),
      h('Tarde', 'deporte', 'Gran Simultánea de Ajedrez San Lorenzo + hinchables en barrios (Santiago, La Encarnación)', 'Parque Miguel Servet y barrios', 1020),
      h('18:30', 'toros', 'Corrida de El Pilar: Talavante, Emilio de Justo y puerta grande de Aarón Palacio (2 orejas)', 'Plaza de Toros', 1110),
      h('19:00', 'festival', 'Reberde Fest (Peña Albahaca Reberde): Ixeya, Radices y Bosnerau', 'Parque Universidad', 1140),
      h('20:00', 'infantil', 'Trotamundos: «Finito infinito»', 'Solárium (Parque Miguel Servet)', 1200),
      h('20:30', 'verbena', 'Orquesta Fórmula Show (pases 20:30 y 24:00)', 'Plaza Luis López Allué', 1230),
      h('21:00', 'folclore', 'Ciclo «Suena la Jota»', 'Parque Miguel Servet', 1260),
      h('22:30', 'folk', 'XXVI Iberi@huesca.folk: Aulaga Folk + Pere Romaní (trío)', 'Plaza General Alsina', 1350),
      h('23:30', 'musica', 'Fiesta Los 40 Classic + DJ Apolo White', 'Plaza de Navarra', 1410),
      h('00:15', 'concierto', 'Nil Moliner + madrugada con DJ Javi Morata (03:00–06:30)', 'Palacio de Congresos (exterior)', 1455),
    ],
  },
  {
    fecha: '12', titulo: 'Presentación Infantil, Eclipse Total de Sol, Roca Rey y Big Lois', subtitulo: '12 actos',
    hitos: [
      h('08:00', 'toros', 'Vaquillas matinales en la Plaza de Toros', 'Plaza de Toros', 480),
      h('11:45', 'tradicion', 'Presentación tradicional de los niños y niñas ante San Lorenzo', 'Basílica de San Lorenzo', 705),
      h('12:00', 'barrios', 'Gigantes y Cabezudos (12:00–13:30: Dr. Artero, Av. Paz, Las Flores y Pl. Cervantes) + hinchables', 'María Auxiliadora y Santiago', 720),
      h('Día', 'astronomia', 'Eclipse Total de Sol: observación guiada y pantallas en directo', 'Parque Tecnológico Walqa / Planetario', 780),
      h('18:30', 'toros', 'Corrida de Luis Algarra: Castella y puerta grande de Roca Rey y Cristiano Torres', 'Plaza de Toros', 1110),
      h('19:00', 'musica', 'Ciclo de conciertos: Lyfontan, Diana’s Rats y Dedito Finger', 'Parque Universidad', 1140),
      h('19:00', 'inclusion', 'Feria Inclusiva sin ruido ni luces intensas (19:00–20:30)', 'Recinto Ferial', 1140),
      h('20:30', 'verbena', 'Orquesta Nueva Alaska (pases 20:30 y 24:00)', 'Plaza Luis López Allué', 1230),
      h('21:00', 'folclore', 'Ciclo «Suena la Jota»', 'Parque Miguel Servet', 1260),
      h('22:30', 'folk', 'Clausura Iberi@huesca.folk: Olga y los Ministriles (50 años gaita de boto)', 'Plaza General Alsina', 1350),
      h('23:30', 'musica', 'Deltó! (tributo a Extremoduro) + JVX', 'Plaza de Navarra', 1410),
      h('00:15', 'concierto', 'Big Lois + madrugada con DJ Iván Rico & Carlos Pérez (03:00–06:30)', 'Palacio de Congresos (exterior)', 1455),
    ],
  },
  {
    fecha: '13', titulo: 'Encierro Infantil, Victorino Martín, Circo en Catedral y Nacha Pop', subtitulo: '12 actos',
    hitos: [
      h('07:30', 'penas', 'Pasacalles matinales de las peñas hacia el coso taurino', 'Centro → Plaza de Toros', 450),
      h('08:00', 'toros', 'Suelta de vaquillas matinales amenizada por charangas', 'Plaza de Toros', 480),
      h('11:00', 'infantil', 'Encierro infantil con minibueyes y carretones + parques refrescantes', 'Plaza de San Lorenzo → Plaza de Toros', 660),
      h('18:30', 'toros', 'Regreso de Victorino Martín: El Cid, Escribano y Morenito de Aranda (puerta grande con el ganadero)', 'Plaza de Toros', 1110),
      h('19:00', 'inclusion', 'Segunda franja de Feria Inclusiva (19:00–20:30)', 'Recinto Ferial', 1140),
      h('20:00', 'infantil', 'Almozandia Teatro «Los Tropezantes» + concierto de la Banda de Música', 'Solárium (Parque Miguel Servet)', 1200),
      h('20:30', 'verbena', 'Orquesta Cimarrón (pases 20:30 y 24:00)', 'Plaza Luis López Allué', 1230),
      h('21:00', 'folclore', 'Ciclo «Suena la Jota»', 'Parque Miguel Servet', 1260),
      h('22:00', 'circo', 'Compañía La Banda: «Yûgen»', 'Plaza de la Catedral', 1320),
      h('23:00', 'pirotecnia', 'Segunda colección de fuegos artificiales', 'Parque Universidad (suspendido por riesgo de incendios en Las Peñas de Riglos)', 1380, 'suspendido'),
      h('23:30', 'musica', 'Huesca en Tránsito: Null, Zumo de Lepra y Fongo + DJ Álex Sodeto', 'Plaza de Navarra', 1410),
      h('00:15', 'concierto', 'Nacha Pop + madrugada con DJ Aarón Torres & Coloma (03:00–06:30)', 'Palacio de Congresos (exterior)', 1455),
    ],
  },
  {
    fecha: '14', titulo: 'Barrios, Gaiteros, Rejones, Circo en Catedral y Andrés Campo', subtitulo: '9 actos',
    hitos: [
      h('12:00', 'barrios', 'Gigantes, Cabezudos y Caballicos con gaiteros + hinchables de agua', 'Santo Domingo, San Martín y San Lorenzo', 720),
      h('18:30', 'toros', 'Corrida de rejones (Luis Albarrán): Leonardo Hernández, Lea Vicens y Sergio Pérez de Gregorio', 'Plaza de Toros', 1110),
      h('19:00', 'folclore', 'XIII Trobada de Gaiteros de Aragón (cierre conjunto 00:30)', 'Coso Alto/Bajo, Catedral, San Antonio → Basílica', 1140),
      h('20:00', 'infantil', 'Animación familiar y juegos creativos en parques', 'Parque Miguel Servet y Encuentro', 1200),
      h('20:30', 'verbena', 'Orquesta Sabor Sabor (pases 20:30 y 24:00)', 'Plaza Luis López Allué', 1230),
      h('21:00', 'folclore', 'Clausura del ciclo «Suena la Jota»', 'Parque Miguel Servet', 1260),
      h('22:00', 'circo', 'Eunoia Kolektiva: «Tenet»', 'Plaza de la Catedral', 1320),
      h('23:30', 'musica', 'The Salsa Punk Orkestra + DJ Latre', 'Plaza de Navarra', 1410),
      h('00:15', 'concierto', 'Andrés Campo (concierto y cierre techno hasta las 06:30)', 'Palacio de Congresos (exterior)', 1455),
    ],
  },
  {
    fecha: '15', titulo: 'Mayores, Ciclismo, Ofrenda de Flores y Despedida al Santo', subtitulo: '8 actos',
    hitos: [
      h('07:30', 'penas', 'Últimos pasacalles matinales rumbo al coso taurino', 'Centro → Plaza de Toros', 450),
      h('08:00', 'toros', 'Última suelta de vaquillas con la charanga de la Peña Los 30', 'Plaza de Toros', 480),
      h('Mañana', 'social-deporte', 'Homenaje a Mayores (migas y Eliseo Pérez «Sein») · LXXIII Gran Premio Ciclismo y III femenina', 'Palacio de Congresos y Av. Monreal', 630),
      h('17:30', 'infantil', 'Última jornada de hinchables refrescantes', 'Parque San Martín y La Encarnación', 1050),
      h('19:00', 'tradicion', 'Solemne Ofrenda de Flores y Frutos a San Lorenzo (Danzantes de Huesca y Apiés, Banda de Música)', 'Av. Monreal → Coso → Basílica', 1140),
      h('22:45', 'cabalgata', 'Cabalgata Fin de Fiestas con las peñas recreativas y mairalesas', 'Plaza Santo Domingo → San Lorenzo', 1365),
      h('23:30', 'cierre', 'Despedida al Santo («¡Adiós, San Lorenzo, adiós!») con las pañoletas en alto', 'Plaza de San Lorenzo', 1410),
      h('00:00', 'pirotecnia', 'Traca final de fiestas (fuegos de clausura suprimidos en solidaridad por los incendios)', 'Plaza de Navarra', 1440, 'suspendido'),
    ],
  },
];
