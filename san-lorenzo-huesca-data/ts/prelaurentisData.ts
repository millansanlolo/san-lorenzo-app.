export interface PrelaurentisPillar {
  label: string;
  title: string;
  period: string;
  detail: string;
}

export interface PrelaurentisTimelineEvent {
  date: string;
  title: string;
  place: string;
  detail: string;
}

export interface RepresentativeGroup {
  entity: string;
  mayor: string;
  infantil: string;
  note?: string;
}

export interface TriduoDay {
  date: string;
  time: string;
  preacher: string;
  music: string;
}

export interface PrelaurentisSportRecord {
  discipline: string;
  tournament: string;
  dateAndVenue: string;
  summary: string;
}

export const PRELAURENTIS_PILLARS: PrelaurentisPillar[] = [
  {
    label: 'Concepto y origen',
    title: 'Prelaurentis Peñista',
    period: 'Finales de julio – 01 ago',
    detail:
      'Impulsado por el Ayuntamiento y las seis peñas recreativas para encender el ambiente juvenil y musical en la Plaza Luis López Allué (El Mercado) antes de agosto.',
  },
  {
    label: 'Antesala institucional',
    title: 'Pórtico Laurentino',
    period: '01 – 08 de agosto',
    detail:
      'Semana tradicional que reúne actos religiosos como la Cuna de San Lorenzo en Loreto, ensayos de los Danzantes, conferencias taurinas y grandes torneos deportivos.',
  },
  {
    label: 'Casetas de socios',
    title: 'Porches de Galicia',
    period: 'Desde el 01 de agosto',
    detail:
      'Las seis peñas instalan sus casetas desde primera hora del 1 de agosto con largas filas para renovar carnés, tramitar nuevas altas y recoger abonos taurinos.',
  },
  {
    label: 'Gastronomía previa',
    title: 'Huesca se cocina al chilindrón',
    period: '24 jul – 07 ago',
    detail:
      'Herencia del certamen histórico de Radio Huesca junto a Hostelería de Huesca y Bodega Sommos: 24 bares sirven pollo al chilindrón en ración, tapa o pulga.',
  },
];

export const PRELAURENTIS_2026_EVENTS: PrelaurentisTimelineEvent[] = [
  {
    date: '10 JUN',
    title: 'Presentación del cartel oficial de San Lorenzo 2026',
    place: 'Plaza de Navarra (frente al Casino)',
    detail:
      'Obra de la ilustradora oscense Marta Alonso en blanco y verde con el cohete, la albahaca, la parrilla, el porrón, la pañoleta y las estrellas de San Lorenzo.',
  },
  {
    date: '24 JUL–07 AGO',
    title: 'Campaña gastronómica «Huesca se cocina al chilindrón»',
    place: '24 establecimientos de Huesca',
    detail:
      'Tapas, pulgas, croquetas, pan bao y cazuelas tradicionales dedicadas al guiso laurentino, maridadas con vinos D.O.P. Somontano.',
  },
  {
    date: '24 JUL · 22:30',
    title: 'Concierto inaugural de la Banda de Música de Huesca',
    place: 'Plaza Luis López Allué',
    detail:
      'Cita sinfónica de apertura del Prelaurentis con la colaboración de Radio Huesca y la Asociación Española Contra el Cáncer (AECC).',
  },
  {
    date: '25 JUL · 18:00 y 23:30',
    title: 'XXXV Petanca «Prelaurentis» y Fundadores Manacor + DJ Lori Larraz',
    place: 'Camino de Loreto y Plaza Luis López Allué',
    detail:
      'Torneo en la sede del Club Petanca Alegría Laurentina (18:00) y arranque nocturno del Prelaurentis Peñista en El Mercado (23:30, Caja Rural de Aragón).',
  },
  {
    date: '29 JUL · 20:00',
    title: 'Entrega de la Parrilla de Oro 2026 a Ernesto Escar Monaj',
    place: 'Patio del Museo de Huesca',
    detail:
      'Máxima distinción municipal concedida por unanimidad tras 38 años como jefe de Protocolo del Ayuntamiento, con actuación musical de Ery Praderas.',
  },
  {
    date: '30 JUL · 20:30',
    title: 'La Ronda de Boltaña (Fundación Anselmo Pié Sopena)',
    place: 'Teatro Olimpia',
    detail:
      'Esperado debut en solitario de la formación altoaragonesa dentro de la programación cultural previa, con el cartel de entradas agotadas.',
  },
  {
    date: '31 JUL · 10:00–00:00',
    title: 'Green Friday, Imposición de Bandas (22:00) y Picoco’s Band',
    place: 'Plaza de Navarra y Plaza Luis López Allué',
    detail:
      'Comercio en la calle con charanga y batucada (10:00–22:00), Gala de las 28 Mairalesas y Mainate con Regina Trigo y Óscar Badías (22:00) y concierto de Picoco’s Band + DJ Álex Curreya (00:00).',
  },
  {
    date: '01 AGO · Porches, Círculo y Toros',
    title: 'Apertura de casetas, XXXVI Ajedrez, Grand Prix (22:00) y Huesca en Tránsito (23:30)',
    place: 'Porches de Galicia, Círculo Oscense, Plaza de Toros y López Allué',
    detail:
      'Alta de socios peñistas desde la mañana, torneo rápido internacional de ajedrez, pruebas del Grand Prix entre peñas (22:00) y conciertos de Sinbâ, Los Pipelines y Salas DJ (23:30, DPH).',
  },
  {
    date: '02 AGO · 12:00',
    title: 'Homenaje a la Cuna de San Lorenzo y reparto de pan',
    place: 'Santuario de Loreto',
    detail:
      'Misa solemne cantada por la Coral de Santo Domingo, ofrenda de flores, frutos y albahaca de Corporación, peñas y Danzantes, y reparto de mil raciones de pan de San Lorenzo.',
  },
  {
    date: '02 AGO · 19:30',
    title: 'Estreno de «Emociones de nuestra tierra» (Toño Julve)',
    place: 'Teatro Olimpia',
    detail:
      'Espectáculo de Emociones a la Carta con ocho músicos y seis cantantes repasando el cancionero aragonés, con homenaje a los 50 años de jota de Susana Raya.',
  },
  {
    date: '02–03 AGO',
    title: 'Frontenis, Petanca, Tiro con Arco y «Ven a bailar la Jota» (20:00)',
    place: 'San Jorge, Plaza Europa, Ciudad Deportiva y López Allué',
    detail:
      'XXXV Open de Frontenis, XXIX Trofeo de Petanca, Trofeo de Tiro con Arco y encuentro popular por la candidatura de la Jota a Patrimonio de la UNESCO (3 ago, 20:00).',
  },
  {
    date: '05 AGO · 09:00 y 18:30',
    title: 'Divulgación del Eclipse Solar y IV Torneo Popular de Bádminton',
    place: 'Plaza Concepción Arenal y Centro Bádminton Huesca',
    detail:
      'Talleres astronómicos y matemáticos sobre el eclipse total del 12 de agosto (Planetario de Aragón y Museo de Matemáticas, días 5 y 6) y torneo de bádminton (18:30).',
  },
  {
    date: '06 AGO · 11:00 y 20:30',
    title: 'Libro «Danzantes de Huesca. Historia Viva», Conferencias Taurinas y Ensayo General',
    place: 'Palacio Villahermosa, Hotel Pedro I y C/ San Jorge',
    detail:
      'Presentación de la obra de Carlos Garcés Manau (11:00, 335 págs.), XXI Conferencias Taurinas y Ensayo General público de los Danzantes con la Banda de Música (20:30, pista junto al Palacio de los Deportes).',
  },
  {
    date: '07 AGO · 18:30 y 19:30',
    title: 'Reparto de pan, Novillada (V Trofeo San Lorenzo) y 1.er día del Triduo',
    place: 'Plaza de Navarra, Plaza de Toros y Basílica de San Lorenzo',
    detail:
      'Reparto tradicional de pan de San Lorenzo en Plaza de Navarra, novillada sin picadores de Los Maños (18:30) e inicio del Solemne Triduo en la Basílica (19:30).',
  },
  {
    date: '08 AGO · 18:30–20:30',
    title: 'Recortadores, 2.º día del Triduo y XXVI Gran Carrera Pedestre',
    place: 'Plaza de Toros, Basílica y Porches de Galicia',
    detail:
      'Concurso Nacional de Recortadores (18:30, toros de Mollalta), segunda jornada del Triduo (19:30) y Memorial Antonio Gutiérrez en Porches de Galicia (20:30) cerrando el Pórtico.',
  },
];

export const MAIRALESAS_2026_BARRIOS: RepresentativeGroup[] = [
  {
    entity: 'Casco Antiguo',
    mayor: 'Jael González Escartín',
    infantil: 'Elisa Hamon Omiste',
  },
  {
    entity: 'Santo Domingo y San Martín',
    mayor: 'Nayade Mena Puente',
    infantil: 'Lucía Paradís Sobrevía',
  },
  {
    entity: 'San Lorenzo',
    mayor: 'Lucía Sierra Bretos',
    infantil: 'Carla Calavia Otín',
  },
  {
    entity: 'Santiago',
    mayor: 'Ainara Palomar Jiménez',
    infantil: 'Julia Jiménez Correia',
  },
  {
    entity: 'La Encarnación',
    mayor: 'Juan Carlos Morante Ortega (Mainate)',
    infantil: 'Valeria Cañaveras Alvaro',
    note: 'Tercer año consecutivo con representación masculina como Mainate',
  },
  {
    entity: 'San José',
    mayor: 'Cruz del Pilar Coronas Cubas',
    infantil: 'Antonella Castelblanco López',
  },
  {
    entity: 'María Auxiliadora',
    mayor: 'Lucía Urós Cardiel',
    infantil: 'Vega Machuca Rapún',
  },
  {
    entity: 'Barrios Rurales',
    mayor: 'Carla Monesma Yebra',
    infantil: 'Olivia Zamora Garrido',
  },
];

export const MAIRALESAS_2026_PENAS: RepresentativeGroup[] = [
  {
    entity: 'Alegría Laurentina',
    mayor: 'Eider Orta González',
    infantil: 'Helena López Hernández',
  },
  {
    entity: 'Peña Zoiti',
    mayor: 'Leyre Egea Susín',
    infantil: 'Vega y Alma Alquézar San Román',
    note: 'Primera vez con dos hermanas gemelas como mairalesas infantiles',
  },
  {
    entity: 'Peña La Parrilla',
    mayor: 'Inés Arce Mendoza',
    infantil: 'Nunilo Mellado Mingarro',
  },
  {
    entity: 'Los Que Faltaban',
    mayor: 'Lucía Ubico Alfanca',
    infantil: 'Sara Miravé Pardo',
  },
  {
    entity: 'Peña Los 30',
    mayor: 'Aitana Martínez Azagra',
    infantil: 'Irina Romero Falceto',
  },
  {
    entity: "Peña 10 d'Agosto",
    mayor: 'India Castán Leiva',
    infantil: 'Luna Castán Losantos',
  },
];

export const TRIDUO_2026: TriduoDay[] = [
  {
    date: '07 AGO · Día 1',
    time: '19:30 h',
    preacher: 'D. José Alegre Lanuza (Vicario General y Moderador de la Curia)',
    music: 'Coral Diego de Pontac',
  },
  {
    date: '08 AGO · Día 2',
    time: '19:30 h',
    preacher: 'D. Fernando Altemir Pardo (Vicario de Caridad, Evangelización y Formación)',
    music: 'Coro de la Catedral de Huesca',
  },
  {
    date: '09 AGO · Día 3',
    time: '19:30 h',
    preacher: 'P. Pedro Aguado Cuesta, Sch. P. (Obispo de Huesca y de Jaca)',
    music: 'Coro de la Real Basílica (y Solemnes Completas a las 21:00 h)',
  },
];

export const PRELAURENTIS_SPORTS_2026: PrelaurentisSportRecord[] = [
  {
    discipline: 'Ajedrez',
    tournament: 'XXXVI Torneo Internacional «San Lorenzo»',
    dateAndVenue: '01 ago · Círculo Oscense',
    summary:
      'Campeón absoluto el Gran Maestro David Lariño (8/9 puntos), seguido de Kostiantyn Zazuliak y Sergio Atarés.',
  },
  {
    discipline: 'Atletismo urbano',
    tournament: 'XXVI Gran Carrera Pedestre · Memorial Antonio Gutiérrez',
    dateAndVenue: '08 ago · 20:30 h · Porches de Galicia',
    summary:
      'Doblete del club oscense Intec Zoiti: victoria masculina para Hamza Omari al esprint y femenina para Marta Fontán.',
  },
  {
    discipline: 'Pelota y raqueta',
    tournament: 'XXXV Open de Frontenis y IV Bádminton San Lorenzo',
    dateAndVenue: '02–03 y 05 ago · San Jorge y Centro Bádminton',
    summary:
      'Frontenis en los frontones de San Jorge (Club Oscense de Pelota) y IV Torneo Popular del Club Bádminton Huesca.',
  },
  {
    discipline: 'Petanca y tiro',
    tournament: 'Petanca Prelaurentis y San Lorenzo · Tiro con Arco y Olímpico',
    dateAndVenue: '25 jul y principios de agosto · Camino Loreto, Plaza Europa y Escriche',
    summary:
      'XXXV Torneo Alegría Laurentina, XXIX Trofeo Club Petanca San Lorenzo, Club Almogávares de Tiro con Arco y Club de Tiro Loreto.',
  },
];
