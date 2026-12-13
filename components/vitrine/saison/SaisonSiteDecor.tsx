"use client";

import type { CSSProperties } from "react";
import { useSaison } from "@/hooks/useSaison";
import { BouleNoel } from "./SaisonArt";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

/** Boules suspendues aux deux bords de l'écran : position, longueur de fil, taille, couleur, balancement. */
const BOULES: ReadonlyArray<{ side: "left" | "right"; at: string; top: string; w: number; c: string; d: string; extra?: boolean }> = [
  { side: "left", at: "1.5%", top: "-14px", w: 30, c: "#D7263D", d: "3.6s" },
  { side: "left", at: "6.5%", top: "-34px", w: 24, c: "#F0B429", d: "4.4s", extra: true },
  { side: "left", at: "11%", top: "-8px", w: 28, c: "#1FA971", d: "3.9s", extra: true },
  { side: "right", at: "1.5%", top: "-24px", w: 28, c: "#1FA971", d: "4.1s" },
  { side: "right", at: "6.5%", top: "-10px", w: 32, c: "#D7263D", d: "3.5s", extra: true },
  { side: "right", at: "11.5%", top: "-30px", w: 24, c: "#F0B429", d: "4.7s", extra: true },
];

/**
 * Décor de Noël commun à toutes les pages de la vitrine : boules qui se balancent depuis le haut
 * de l'écran. Fixe, derrière la barre flottante, jamais interactif. Rien hors Noël.
 */
export function SaisonSiteDecor() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <div aria-hidden data-saison-decor className="pointer-events-none fixed inset-x-0 top-0 z-40 h-0">
      {BOULES.map((b, i) => (
        <span
          key={i}
          className={`saison-sway absolute origin-top ${b.extra ? "hidden sm:block" : ""}`}
          style={{ [b.side]: b.at, top: b.top, width: b.w, "--d": b.d, "--delay": `${-i * 0.6}s` } as VarStyle}
        >
          <BouleNoel couleur={b.c} className="h-auto w-full drop-shadow-md" />
        </span>
      ))}
    </div>
  );
}
