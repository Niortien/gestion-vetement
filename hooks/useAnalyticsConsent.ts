"use client";

import { useConsentStore } from "@/stores/consentStore";

/** Vrai uniquement si le visiteur a accepté les cookies de mesure d'audience (et que son choix est relu). */
export function useAnalyticsConsent(): boolean {
  return useConsentStore((s) => s.hydrated && s.choice === "accepted");
}
