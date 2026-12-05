// Datos de muestra — SOLO para que la app se vea y funcione antes de
// conectar Supabase. Son ficticios y están marcados con estado
// "pendiente"; no representan el programa real de 2027 ni el archivo
// histórico de 2026 (ver nota en el documento de proyecto).
export const ACTOS_DEMO = [
  {
    id: 'demo-1',
    title: 'Chupinazo y pregón',
    categoria: 'tradicional',
    start_time: '2027-08-09T12:00:00',
    location: 'Plaza de la Catedral',
    estado: 'pendiente',
    fuente: 'dato de muestra',
  },
  {
    id: 'demo-2',
    title: 'Suelta de vaquillas',
    categoria: 'taurino',
    start_time: '2027-08-09T08:00:00',
    location: 'Plaza de Toros',
    estado: 'pendiente',
    fuente: 'dato de muestra',
  },
  {
    id: 'demo-3',
    title: 'Procesión y Danzantes',
    categoria: 'tradicional',
    start_time: '2027-08-10T11:00:00',
    location: 'Basílica de San Lorenzo',
    estado: 'pendiente',
    fuente: 'dato de muestra',
  },
  {
    id: 'demo-4',
    title: 'Verbena popular',
    categoria: 'musica',
    start_time: '2027-08-10T22:30:00',
    location: 'Plaza Luis López Allué',
    estado: 'pendiente',
    fuente: 'dato de muestra',
  },
];

export const PENAS_DEMO = [
  { id: 'p1', name: 'Alegría Laurentina', description: 'Almuerzos del día 9, dianas, charangas, rondas.' },
  { id: 'p2', name: 'Zoiti', description: 'Pasacalles, previas y sesiones nocturnas.' },
  { id: 'p3', name: 'La Parrilla', description: 'Saludo al Santo, pañoleta, reparto de melocotón con vino.' },
  { id: 'p4', name: 'Los Que Faltaban', description: 'Actividad desde almuerzos y mediodías hasta toros y barras.' },
  { id: 'p5', name: "Los 30", description: 'Encuentros intergeneracionales, almuerzos, mairalesas.' },
  { id: 'p6', name: "10 d'Agosto", description: 'Participación en actos tradicionales y pasacalles.' },
];
