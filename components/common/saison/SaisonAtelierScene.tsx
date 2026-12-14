"use client";

import { useSaison } from "@/hooks/useSaison";
import { BouleNoel } from "./SaisonArt";
import { NoelImage } from "./NoelImage";

/** Carte de vœux en bas de la navigation de l'atelier : Père Noël, renne et sapin. Rien hors Noël. */
export function SaisonAtelierScene() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div
      aria-label="Joyeux Noël à toute l'équipe"
      role="img"
      data-saison="noel"
      className="relative mb-2 overflow-hidden rounded-2xl px-3 pb-2 pt-3"
      style={{ background: "linear-gradient(160deg, #7A1422 0%, #5B1730 50%, #14532D 100%)" }}
    >
      <div aria-hidden className="absolute inset-x-0 top-0 flex justify-around">
        {["#F0B429", "#E9E4DA", "#F0B429", "#E9E4DA"].map((c, i) => (
          <BouleNoel key={i} couleur={c} className="saison-sway h-auto w-3" style={{ "--d": `${3.6 + i * 0.4}s`, "--delay": `${-i * 0.7}s` } as React.CSSProperties} />
        ))}
      </div>
      <p className="relative mt-3 text-[13px] font-extrabold leading-tight text-white">Joyeux Noël, l&rsquo;équipe !</p>
      <p className="relative text-[11.5px] text-white/80">Bonnes ventes de fêtes</p>
      <div aria-hidden className="relative mt-1 flex items-end justify-between">
        <NoelImage nom="renne" className="h-12 w-auto" sizes="64px" />
        <NoelImage nom="sapin" className="h-12 w-auto" sizes="48px" />
        <NoelImage nom="pereNoel" className="saison-bob h-14 w-auto" sizes="64px" />
      </div>
    </div>
  );
}
