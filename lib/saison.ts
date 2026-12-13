import { fromDate } from "@internationalized/date";
import { APP_TIMEZONE } from "./dateRange";

/**
 * Thème saisonnier de fin d'année, piloté uniquement par la date (fuseau Africa/Abidjan).
 * Source unique : tickets de caisse et vitrine lisent ce module, aucune date n'est codée ailleurs.
 *
 * Calendrier (bornes incluses, mois 1–12) :
 *  - Noël       : 1er décembre → 25 décembre
 *  - Nouvel An  : 26 décembre → 10 janvier
 *  - sinon      : null (aucun visuel ni message saisonnier)
 */
export type Saison = "noel" | "nouvel-an";

export interface JourCalendaire {
  month: number;
  day: number;
}

export const NOEL_DEBUT: JourCalendaire = { month: 12, day: 1 };
export const NOEL_FIN: JourCalendaire = { month: 12, day: 25 };
export const NOUVEL_AN_DEBUT: JourCalendaire = { month: 12, day: 26 };
/** Fin du thème Nouvel An (début janvier, année suivante). */
export const NOUVEL_AN_FIN: JourCalendaire = { month: 1, day: 10 };

/** Message imprimé / affiché en pied de ticket. */
export const TICKET_MESSAGES: Record<Saison, string> = {
  noel: "Joyeux Noël de la part de Dri Valé !",
  "nouvel-an": "Bonne année ! Merci de votre fidélité",
};

const ordre = (j: JourCalendaire): number => j.month * 100 + j.day;

/** Saison pour un jour du calendrier (sans notion d'année : la période chevauche le 31/12). */
export function getSaisonPourJour(jour: JourCalendaire): Saison | null {
  const n = ordre(jour);
  if (n >= ordre(NOEL_DEBUT) && n <= ordre(NOEL_FIN)) return "noel";
  if (n >= ordre(NOUVEL_AN_DEBUT) || n <= ordre(NOUVEL_AN_FIN)) return "nouvel-an";
  return null;
}

/** Saison à un instant donné, lue dans le fuseau métier (jamais celui de l'appareil). */
export function getSaison(date: Date = new Date()): Saison | null {
  const { month, day } = fromDate(date, APP_TIMEZONE);
  return getSaisonPourJour({ month, day });
}
