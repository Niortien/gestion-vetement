"use client";

import { useSaison } from "@/hooks/useSaison";
import { ChapeauNoel } from "./SaisonArt";

/** Bonnet de Père Noël posé sur le logo. À placer dans un parent `relative` autour du logo. */
export function SaisonLogoHat({ className = "" }: { className?: string }) {
  const saison = useSaison();
  if (saison !== "noel") return null;
  return (
    <span aria-hidden className={`pointer-events-none absolute -left-2 -top-3 z-10 -rotate-[18deg] ${className}`}>
      <ChapeauNoel className="h-6 w-auto drop-shadow" />
    </span>
  );
}
