// Rellena esto con los datos de tu proyecto Supabase
// (Project Settings → API, en supabase.com). La "anon key" es pública
// por diseño: Supabase la protege con las políticas RLS del esquema SQL,
// no hace falta esconderla.
export const SUPABASE_URL = 'https://TU-PROYECTO.supabase.co';
export const SUPABASE_ANON_KEY = 'TU-ANON-KEY';

// Para la pantalla Mapa: API key de Google Maps JavaScript API
// (console.cloud.google.com → APIs y servicios → Credenciales → Crear
// credenciales → Clave de API; antes activa "Maps JavaScript API" en la
// biblioteca de APIs). Hace falta una cuenta de Google Cloud con tarjeta
// asociada, aunque el uso de esta app cae dentro del nivel gratuito. Es
// pública por diseño (viaja en el HTML que carga cualquiera): en la
// propia consola, restringe la clave por "referentes HTTP" a tu dominio
// (millansanlolo.github.io/san-lorenzo-app./*) para que nadie más pueda
// usarla desde otra web.
export const GOOGLE_MAPS_API_KEY = 'AIzaSyCWGc_PvRSCn6UFC656vShTbszbFKB87-c';
