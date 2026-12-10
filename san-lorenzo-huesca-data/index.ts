export * from './ts/sanLorenzoData';
export * from './ts/prelaurentisData';
export * from './ts/edition2026Data';

import {
  DAILY_CHRONOLOGY,
  FESTIVAL_WEEK,
  HERO_METRICS,
  PENAS_RECREATIVAS,
  ROADMAP_BRANCHES,
  TRADITIONS,
  URBAN_ZONES,
} from './ts/sanLorenzoData';
import {
  MAIRALESAS_2026_BARRIOS,
  MAIRALESAS_2026_PENAS,
  PRELAURENTIS_2026_EVENTS,
  PRELAURENTIS_PILLARS,
  PRELAURENTIS_SPORTS_2026,
  TRIDUO_2026,
} from './ts/prelaurentisData';
import {
  COMPLETE_2026_SCHEDULE,
  CULTURE_SERVICES_2026,
  EDITION_2026_HIGHLIGHTS,
  STAGES_2026,
  TAURINE_2026,
  TROPHIES_AND_SPORTS_2026,
} from './ts/edition2026Data';

export const SAN_LORENZO_EXPORT = {
  guiaGeneral: {
    heroMetrics: HERO_METRICS,
    dailyChronology: DAILY_CHRONOLOGY,
    festivalWeek: FESTIVAL_WEEK,
    penasRecreativas: PENAS_RECREATIVAS,
    urbanZones: URBAN_ZONES,
    traditions: TRADITIONS,
    roadmapBranches: ROADMAP_BRANCHES,
  },
  prelaurentis2026: {
    pillars: PRELAURENTIS_PILLARS,
    timelineEvents: PRELAURENTIS_2026_EVENTS,
    mairalesasBarrios: MAIRALESAS_2026_BARRIOS,
    mairalesasPenas: MAIRALESAS_2026_PENAS,
    solemneTriduo: TRIDUO_2026,
    sports: PRELAURENTIS_SPORTS_2026,
  },
  edicion2026: {
    highlights: EDITION_2026_HIGHLIGHTS,
    stages: STAGES_2026,
    taurineFair: TAURINE_2026,
    dailySchedule: COMPLETE_2026_SCHEDULE,
    trophiesAndSports: TROPHIES_AND_SPORTS_2026,
    cultureAndServices: CULTURE_SERVICES_2026,
  },
} as const;
