"use client";

import { useEffect } from "react";
import { Button } from "@heroui/react";
import { useConsentStore, type ConsentChoice } from "@/stores/consentStore";

/**
 * Bandeau de consentement : mesure d'audience (Google Analytics / Tag Manager) uniquement après « Accepter ».
 * « Refuser » et « Accepter » ont le même poids visuel. Le choix est mémorisé sur l'appareil et modifiable
 * depuis « Gérer les cookies » (pied de page).
 */
export function CookieBanner() {
  const hydrated = useConsentStore((s) => s.hydrated);
  const choice = useConsentStore((s) => s.choice);
  const reopened = useConsentStore((s) => s.reopened);
  const decide = useConsentStore((s) => s.decide);

  useEffect(() => {
    void Promise.resolve(useConsentStore.persist.rehydrate()).then(() => useConsentStore.getState().setHydrated());
  }, []);

  if (!hydrated || (choice !== null && !reopened)) return null;

  const answer = (next: ConsentChoice) => {
    const wasAccepted = choice === "accepted";
    decide(next);
    // Les scripts de mesure déjà chargés ne se déchargent pas : on recharge pour couper la mesure.
    if (next === "refused" && wasAccepted) window.location.reload();
  };

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
      className="fixed inset-x-3 bottom-24 z-[70] rounded-2xl border p-4 shadow-2xl md:bottom-4 md:left-4 md:right-auto md:max-w-md"
      style={{ backgroundColor: "var(--v-s1)", color: "var(--v-text)", borderColor: "var(--v-border)" }}
    >
      <p id="cookie-title" className="text-[15px] font-bold">Cookies de mesure d&apos;audience</p>
      <p id="cookie-desc" className="mt-1.5 text-[13px] leading-snug" style={{ color: "var(--v-muted)" }}>
        Avec ton accord, on utilise Google Analytics pour savoir quelles pages sont visitées et améliorer la boutique.
        Aucune donnée de commande n&apos;est envoyée. Tu peux changer d&apos;avis à tout moment.
      </p>
      <div className="mt-3.5 grid grid-cols-2 gap-2.5">
        <Button
          radius="full"
          variant="bordered"
          className="h-11 text-sm font-bold"
          style={{ borderColor: "var(--v-text)", color: "var(--v-text)" }}
          onPress={() => answer("refused")}
        >
          Refuser
        </Button>
        <Button
          radius="full"
          className="h-11 text-sm font-bold"
          style={{ backgroundColor: "#F0B429", color: "#0C0C0E" }}
          onPress={() => answer("accepted")}
        >
          Accepter
        </Button>
      </div>
    </section>
  );
}
