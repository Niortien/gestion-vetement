import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type ConsentChoice = "accepted" | "refused";

interface ConsentState {
  /** Choix du visiteur sur les cookies de mesure d'audience ; null tant qu'il n'a pas répondu. */
  choice: ConsentChoice | null;
  /** Vrai une fois le choix relu depuis le stockage local (évite tout écart serveur/client). */
  hydrated: boolean;
  /** Bandeau rouvert volontairement (lien « Gérer les cookies »). */
  reopened: boolean;
  setHydrated: () => void;
  decide: (choice: ConsentChoice) => void;
  reopen: () => void;
}

export const useConsentStore = create<ConsentState>()(
  persist(
    (set) => ({
      choice: null,
      hydrated: false,
      reopened: false,
      setHydrated: () => set({ hydrated: true }),
      decide: (choice) => set({ choice, reopened: false }),
      reopen: () => set({ reopened: true }),
    }),
    {
      name: "dv-consent",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ choice: state.choice }),
      // Lecture déclenchée à la main côté client (ConsentManager) : le premier rendu reste identique au serveur.
      skipHydration: true,
    },
  ),
);
