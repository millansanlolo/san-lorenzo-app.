// Datos de muestra — SOLO para que la app se vea y funcione antes de
// conectar Supabase. Son ficticios y están marcados con estado
// "pendiente"; no representan el programa real de 2027 ni el archivo
// histórico de 2026 (ver nota en el documento de proyecto). El volumen y
// la variedad de categorías se han ampliado a propósito para que la app
// se note completa incluso en modo demo.
export const ACTOS_DEMO = [
  { id: 'd1', title: 'Chupinazo y pregón', categoria: 'tradicional', start_time: '2027-08-09T12:00:00', location: 'Plaza de la Catedral', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd2', title: 'Almuerzo popular', categoria: 'tradicional', start_time: '2027-08-09T08:00:00', location: 'Plaza Luis López Allué', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd3', title: 'Suelta de vaquillas', categoria: 'taurino', start_time: '2027-08-09T08:00:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd4', title: 'Cabalgata del pregón', categoria: 'tradicional', start_time: '2027-08-09T12:15:00', location: 'Casco histórico', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd5', title: 'Verbena de inicio', categoria: 'musica', start_time: '2027-08-09T20:30:00', location: 'Plaza Luis López Allué', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd6', title: 'Solemnes Completas', categoria: 'religioso', start_time: '2027-08-09T21:00:00', location: 'Basílica de San Lorenzo', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd7', title: 'Sesión folk en la plaza', categoria: 'musica', start_time: '2027-08-09T22:30:00', location: 'Plaza General Alsina', estado: 'pendiente', fuente: 'dato de muestra' },

  { id: 'd8', title: 'Rosario de la Aurora', categoria: 'religioso', start_time: '2027-08-10T07:00:00', location: 'Casco histórico', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd9', title: 'Reparto de albahaca', categoria: 'tradicional', start_time: '2027-08-10T08:00:00', location: 'Puertas de la Basílica', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd10', title: 'Procesión y Danzantes', categoria: 'tradicional', start_time: '2027-08-10T11:00:00', location: 'Basílica de San Lorenzo', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd11', title: 'Misa Pontifical', categoria: 'religioso', start_time: '2027-08-10T10:30:00', location: 'Basílica de San Lorenzo', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd12', title: 'Corrida del día grande', categoria: 'taurino', start_time: '2027-08-10T18:30:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd13', title: 'Verbena popular', categoria: 'musica', start_time: '2027-08-10T22:30:00', location: 'Plaza Luis López Allué', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd14', title: 'Castillo de fuegos artificiales', categoria: 'pirotecnia', start_time: '2027-08-10T23:30:00', location: 'Parque Miguel Servet', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd15', title: 'Concierto de madrugada', categoria: 'musica', start_time: '2027-08-11T00:15:00', location: 'Palacio de Congresos', estado: 'pendiente', fuente: 'dato de muestra' },

  { id: 'd16', title: 'Vaquillas con charanga', categoria: 'taurino', start_time: '2027-08-11T08:00:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd17', title: 'Fiesta del Comercio', categoria: 'otro', start_time: '2027-08-11T09:30:00', location: 'Calle Mayor', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd18', title: 'Misa de la Cofradía', categoria: 'religioso', start_time: '2027-08-11T11:00:00', location: 'Basílica de San Lorenzo', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd19', title: 'Degustación de chilindrón', categoria: 'gastronomia', start_time: '2027-08-11T13:00:00', location: 'Plaza de San Pedro', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd20', title: 'Corrida de toros', categoria: 'taurino', start_time: '2027-08-11T18:30:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd21', title: 'Fiesta pañista en el parque', categoria: 'musica', start_time: '2027-08-11T19:00:00', location: 'Parque Miguel Servet', estado: 'pendiente', fuente: 'dato de muestra' },

  { id: 'd22', title: 'Presentación de niños y niñas', categoria: 'tradicional', start_time: '2027-08-12T11:45:00', location: 'Basílica de San Lorenzo', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd23', title: 'Taller infantil de gigantes', categoria: 'infantil', start_time: '2027-08-12T12:30:00', location: 'Parque del Encuentro', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd24', title: 'Circo familiar', categoria: 'infantil', start_time: '2027-08-12T20:00:00', location: 'Parque Miguel Servet', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd25', title: 'Corrida con puerta grande', categoria: 'taurino', start_time: '2027-08-12T18:30:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd26', title: 'Feria inclusiva (sin ruido ni luces)', categoria: 'infantil', start_time: '2027-08-12T19:00:00', location: 'Parque de la Universidad', estado: 'pendiente', fuente: 'dato de muestra' },

  { id: 'd27', title: 'Encierro infantil con minibueyes', categoria: 'infantil', start_time: '2027-08-13T11:00:00', location: 'Casco histórico', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd28', title: 'Corrida de toros', categoria: 'taurino', start_time: '2027-08-13T18:30:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd29', title: 'Circo en la Catedral', categoria: 'infantil', start_time: '2027-08-13T22:00:00', location: 'Plaza de la Catedral', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd30', title: 'Fuegos artificiales', categoria: 'pirotecnia', start_time: '2027-08-13T23:00:00', location: 'Parque Miguel Servet', estado: 'pendiente', fuente: 'dato de muestra' },

  { id: 'd31', title: 'Corrida de rejones', categoria: 'taurino', start_time: '2027-08-14T18:30:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd32', title: 'Trobada de gaiteros de Aragón', categoria: 'musica', start_time: '2027-08-14T19:00:00', location: 'Plaza General Alsina', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd33', title: 'Actividad de barrios', categoria: 'otro', start_time: '2027-08-14T18:00:00', location: 'Barrio de Perpetuo Socorro', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd34', title: 'Circo nocturno', categoria: 'infantil', start_time: '2027-08-14T22:00:00', location: 'Plaza de la Catedral', estado: 'pendiente', fuente: 'dato de muestra' },

  { id: 'd35', title: 'Última suelta de vaquillas', categoria: 'taurino', start_time: '2027-08-15T08:00:00', location: 'Plaza de Toros', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd36', title: 'Homenaje a los mayores', categoria: 'tradicional', start_time: '2027-08-15T11:00:00', location: 'Plaza Luis López Allué', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd37', title: 'Gran Premio de ciclismo', categoria: 'deporte', start_time: '2027-08-15T11:30:00', location: 'Recorrido urbano', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd38', title: 'Solemne Ofrenda de Flores', categoria: 'religioso', start_time: '2027-08-15T19:00:00', location: 'Basílica de San Lorenzo', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd39', title: 'Cabalgata Fin de Fiestas', categoria: 'tradicional', start_time: '2027-08-15T22:45:00', location: 'Casco histórico', estado: 'pendiente', fuente: 'dato de muestra' },
  { id: 'd40', title: 'Despedida al Santo', categoria: 'religioso', start_time: '2027-08-15T23:30:00', location: 'Plaza de la Catedral', estado: 'pendiente', fuente: 'dato de muestra' },
];

export const PENAS_DEMO = [
  { id: 'p1', name: 'Alegría Laurentina', description: 'Almuerzos del día 9, dianas, charangas y rondas por el casco histórico.', fundada: '1965', sede: 'Calle Padre Huesca' },
  { id: 'p2', name: 'Zoiti', description: 'Pasacalles, previas y sesiones nocturnas; muy presente en las vaquillas de la mañana.', fundada: '1972', sede: 'Plaza de San Pedro' },
  { id: 'p3', name: 'La Parrilla', description: 'Saludo al Santo, pañoleta, y el tradicional reparto de melocotón con vino.', fundada: '1958', sede: 'Calle Joaquín Costa' },
  { id: 'p4', name: 'Los Que Faltaban', description: 'Actividad desde los almuerzos y mediodías hasta los toros y las barras nocturnas.', fundada: '1980', sede: 'Casco histórico' },
  { id: 'p5', name: 'Los 30', description: 'Encuentros intergeneracionales, almuerzos y participación en el acto de las mairalesas.', fundada: '1990', sede: 'Plaza Luis López Allué' },
  { id: 'p6', name: "10 d'Agosto", description: 'Participación activa en los actos tradicionales y los pasacalles diarios.', fundada: '1975', sede: 'Barrio de San Vicente' },
  { id: 'p7', name: 'Albahaca Reberde', description: 'Organiza el "Reberde Fest" y actividades de música en vivo en los parques.', fundada: '2001', sede: 'Parque Miguel Servet' },
];

// Información práctica — contenido propio de la app, no procede de ninguna
// fuente externa ni está ligado a un año concreto del programa.
export const PRACTICA_DEMO = [
  {
    id: 'transporte',
    icono: 'autobus',
    titulo: 'Cómo llegar y moverte',
    texto: 'Durante las fiestas hay refuerzo de autobús urbano y líneas nocturnas especiales entre el casco histórico y los barrios. La estación de tren y autobuses queda a 15-20 min andando del centro.',
  },
  {
    id: 'aparcamiento',
    icono: 'aparcamiento',
    titulo: 'Aparcamiento',
    texto: 'El centro se corta al tráfico en los días de mayor afluencia. Los aparcamientos disuasorios periféricos son la opción más cómoda; evita dejar el coche en el casco histórico.',
  },
  {
    id: 'aseos',
    icono: 'wc',
    titulo: 'Aseos públicos',
    texto: 'Se instalan aseos portátiles junto a los escenarios principales y la Plaza de Toros durante toda la semana grande.',
  },
  {
    id: 'sanidad',
    icono: 'cruz',
    titulo: 'Primeros auxilios y farmacias',
    texto: 'Hay un puesto de primeros auxilios junto a la Plaza Luis López Allué, activo en las verbenas. Consulta la farmacia de guardia del día en el Colegio de Farmacéuticos de Huesca.',
  },
  {
    id: 'objetos',
    icono: 'telefono',
    titulo: 'Objetos perdidos y contacto',
    texto: 'La Policía Local gestiona los objetos perdidos durante las fiestas. Para emergencias, el 112 funciona igual que el resto del año.',
  },
];
