"use client";

import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "@/components/common/saison/NoelImage";

/**
 * Le Père Noël passe la tête au-dessus de la carte photo du héros, un renne dépasse sur le côté.
 * Placé derrière la carte (`-z-10` dans le parent `relative` de la carte) : seule la partie qui dépasse se voit.
 */
export function SaisonHeroStageDeco() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison="noel" className="pointer-events-none absolute inset-0 -z-10">
      <NoelImage nom="pereNoel" className="saison-bob absolute -top-[54px] left-8 h-auto w-24 md:-top-[74px] md:w-32" sizes="128px" priority />
      <NoelImage nom="renne" className="absolute -right-20 bottom-32 hidden h-auto w-32 -scale-x-100 md:block" sizes="128px" />
    </div>
  );
}
