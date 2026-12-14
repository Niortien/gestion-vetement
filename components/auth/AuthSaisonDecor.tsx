"use client";

import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "@/components/common/saison/NoelImage";
import { SaisonGuirlande } from "@/components/common/saison/SaisonGuirlande";
import { SaisonTraineau } from "@/components/common/saison/SaisonTraineau";

/**
 * Noël sur le panneau photo de la connexion (desktop) : guirlande en haut, traîneau qui traverse,
 * sapin, cadeaux, renne et Père Noël en bas à droite. Rien hors Noël.
 */
export function AuthSaisonPanneau() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison="noel" className="pointer-events-none absolute inset-0">
      <SaisonGuirlande className="absolute right-0 top-0 w-[58%]" />
      <SaisonTraineau className="absolute inset-x-0 top-[30%] h-32" />
      <div className="absolute bottom-6 right-6 flex items-end gap-1">
        <NoelImage nom="sapin" className="h-28 w-auto" sizes="96px" />
        <NoelImage nom="cadeau" className="h-12 w-auto" sizes="56px" />
        <NoelImage nom="renne" className="h-24 w-auto -scale-x-100" sizes="112px" />
        <NoelImage nom="pereNoel" className="saison-bob h-24 w-auto" sizes="112px" />
      </div>
    </div>
  );
}
