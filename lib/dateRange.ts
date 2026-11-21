import { today, type CalendarDate, type DateValue } from "@internationalized/date";

export type DateRange = { start: DateValue; end: DateValue };

/** Fuseau métier de l'application (Abidjan, UTC+0 sans changement d'heure), indépendant de l'appareil. */
export const APP_TIMEZONE = "Africa/Abidjan";

const DAY_MS = 24 * 60 * 60 * 1000;

/** Date du jour dans le fuseau métier. */
export function todayInApp(): CalendarDate {
  return today(APP_TIMEZONE);
}

/** Date calendaire convertie en `Date` (minuit dans le fuseau métier). */
export function dvToDate(dv: DateValue): Date {
  return dv.toDate(APP_TIMEZONE);
}

/** Début ou fin de journée (fuseau métier), en ISO, pour les paramètres `dateDebut` / `dateFin` de l'API. */
export function dvToISO(dv: DateValue, endOfDay: boolean): string {
  const start = dvToDate(dv);
  return new Date(endOfDay ? start.getTime() + DAY_MS - 1000 : start.getTime()).toISOString();
}
