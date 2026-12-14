"use client";

import type { CSSProperties } from "react";
import { useSaison } from "@/hooks/useSaison";
import { BouleNoel } from "@/components/common/saison/SaisonArt";
import { NoelImage } from "@/components/common/saison/NoelImage";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

interface Suspension {
  side: "left" | "right";
  at: string;
  top: string;
  w: number;
  /** Couleur d'une boule, ou illustration suspendue. */
  objet: string;
  d: string;
  /** Masqué sur mobile pour garder le contenu lisible. */
  extra?: boolean;
}

/** Décor suspendu aux deux bords de l'écran : position, longueur de fil, taille, objet, balancement. */
const SUSPENSIONS: ReadonlyArray<Suspension> = [
  { side: "left", at: "1.5%", top: "-14px", w: 30, objet: "#D7263D", d: "3.6s" },
  { side: "left", at: "5.5%", top: "-2px", w: 22, objet: "cloche", d: "4.2s" },
  { side: "left", at: "9%", top: "-34px", w: 24, objet: "#F0B429", d: "4.4s", extra: true },
  { side: "left", at: "13%", top: "-8px", w: 28, objet: "#1FA971", d: "3.9s", extra: true },
  { side: "left", at: "17%", top: "4px", w: 20, objet: "etoile", d: "4.8s", extra: true },
  { side: "left", at: "21%", top: "-26px", w: 24, objet: "#E9E4DA", d: "3.7s", extra: true },
  { side: "right", at: "1.5%", top: "-24px", w: 28, objet: "#1FA971", d: "4.1s" },
  { side: "right", at: "5.5%", top: "4px", w: 20, objet: "etoile", d: "4.6s" },
  { side: "right", at: "9%", top: "-10px", w: 32, objet: "#D7263D", d: "3.5s", extra: true },
  { side: "right", at: "13.5%", top: "-2px", w: 22, objet: "cloche", d: "4.3s", extra: true },
  { side: "right", at: "17%", top: "-30px", w: 24, objet: "#F0B429", d: "4.7s", extra: true },
  { side: "right", at: "21%", top: "-16px", w: 26, objet: "#D7263D", d: "3.8s", extra: true },
];

/**
 * Décor de Noël commun à toutes les pages de la vitrine : boules, cloches et étoiles qui se balancent depuis le haut
 * de l'écran. Fixe, derrière la barre flottante, jamais interactif. Rien hors Noël.
 */
export function SaisonSiteDecor() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison-decor className="pointer-events-none fixed inset-x-0 top-0 z-40 h-0">
      {SUSPENSIONS.map((b, i) => (
        <span
          key={i}
          className={`saison-sway absolute origin-top flex-col items-center ${b.extra ? "hidden sm:flex" : "flex"}`}
          style={{ [b.side]: b.at, top: b.top, width: b.w, "--d": b.d, "--delay": `${-i * 0.6}s` } as VarStyle}
        >
          {b.objet === "cloche" || b.objet === "etoile" ? (
            <>
              <span className="block h-7 w-px" style={{ backgroundColor: "#C9A227" }} />
              <NoelImage nom={b.objet} className="h-auto w-full drop-shadow-md" sizes="40px" />
            </>
          ) : (
            <BouleNoel couleur={b.objet} className="h-auto w-full drop-shadow-md" />
          )}
        </span>
      ))}
    </div>
  );
}
