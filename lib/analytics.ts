/**
 * Mesure d'audience de la vitrine Dri Valé.
 *  - GA4 en direct : identifiant de mesure `G-…` (NEXT_PUBLIC_GA_MEASUREMENT_ID pour le remplacer).
 *  - Google Tag Manager : conteneur `GTM-…` (NEXT_PUBLIC_GTM_ID pour le remplacer), pour les autres balises.
 * Un identifiant au format invalide n'est pas chargé. Ces identifiants sont publics (visibles dans la page).
 */
const DEFAULT_GA_ID = "G-79BF2XN3XE";
const DEFAULT_GTM_ID = "GTM-N64F2J6B";
const GA_ID_PATTERN = /^G-[A-Z0-9]{4,16}$/;
const GTM_ID_PATTERN = /^GTM-[A-Z0-9]{4,12}$/;

function lireId(brut: string | undefined, parDefaut: string, motif: RegExp): string | null {
  const id = (brut?.trim() || parDefaut).toUpperCase();
  return motif.test(id) ? id : null;
}

export function getGaMeasurementId(): string | null {
  return lireId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, DEFAULT_GA_ID, GA_ID_PATTERN);
}

export function getGtmId(): string | null {
  return lireId(process.env.NEXT_PUBLIC_GTM_ID, DEFAULT_GTM_ID, GTM_ID_PATTERN);
}
