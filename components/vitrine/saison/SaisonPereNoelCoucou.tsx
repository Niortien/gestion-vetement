"use client";

import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "@/components/common/saison/NoelImage";

/**
 * Le Père Noël passe la tête depuis le bord droit de l'écran (« Ho ho ho ! »), puis repart.
 * Au-dessus du dock mobile, jamais cliquable. Immobile, à moitié caché, sous « réduire les animations ».
 */
export function SaisonPereNoelCoucou() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison-coucou className="pointer-events-none fixed bottom-[104px] right-0 z-30 md:bottom-10">
      <div className="saison-coucou relative">
        <span
          className="saison-bulle absolute -top-7 left-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-extrabold shadow-lg md:text-sm"
          style={{ backgroundColor: "#FFFFFF", color: "#B91C1C" }}
        >
          Ho ho ho !
        </span>
        <NoelImage nom="pereNoel" className="h-auto w-16 drop-shadow-xl md:w-24" sizes="96px" />
      </div>
    </div>
  );
}
