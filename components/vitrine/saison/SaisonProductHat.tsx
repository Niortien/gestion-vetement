"use client";

import { useSaison } from "@/hooks/useSaison";
import { ChapeauNoel } from "./SaisonArt";

/**
 * Bonnet de Père Noël posé dans le coin haut-droit d'une photo produit (parent `relative`).
 * Décoratif, non interactif, uniquement pendant Noël.
 */
export function SaisonProductHat({ size = "md", className = "right-1" }: { size?: "md" | "lg"; className?: string }) {
  const saison = useSaison();
  if (saison !== "noel") return null;
  const dim = size === "lg" ? "w-16 md:w-24" : "w-11 md:w-14";
  return (
    <span aria-hidden data-saison-hat className={`pointer-events-none absolute top-0 z-[2] rotate-[14deg] ${className}`}>
      <ChapeauNoel className={`${dim} h-auto drop-shadow-md`} />
    </span>
  );
}
