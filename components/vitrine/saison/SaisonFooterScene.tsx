"use client";

import { useSaison } from "@/hooks/useSaison";
import { BouleNoel, PereNoel, Renne } from "./SaisonArt";

/** Scène de Noël posée au-dessus du pied de page : rennes, Père Noël et guirlande de boules. Rien hors Noël. */
export function SaisonFooterScene() {
  const saison = useSaison();
  if (saison !== "noel") return null;

  return (
    <section
      aria-label="Joyeux Noël de la part de Dri Valé"
      data-saison="noel"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #14532D 0%, #0F3D22 100%)", color: "#fff" }}
    >
      <div aria-hidden className="absolute inset-x-0 top-0 flex justify-around">
        {["#D7263D", "#F0B429", "#1FA971", "#D7263D", "#F0B429", "#1FA971", "#D7263D"].map((c, i) => (
          <BouleNoel key={i} couleur={c} className={`saison-sway h-auto origin-top ${i % 2 ? "w-5" : "w-6"} ${i > 3 ? "hidden sm:block" : ""}`} style={{ "--d": `${3.4 + (i % 3) * 0.6}s`, "--delay": `${-i * 0.5}s` } as React.CSSProperties} />
        ))}
      </div>
      <div className="mx-auto flex max-w-[1280px] items-end justify-between gap-2 px-5 pb-0 pt-16 md:px-8">
        <div aria-hidden className="flex items-end gap-1 sm:gap-3">
          <Renne className="h-16 w-auto sm:h-24" />
          <Renne className="hidden h-20 w-auto -scale-x-100 sm:block sm:h-24" />
        </div>
        <p className="pb-6 text-center text-lg font-extrabold uppercase leading-tight tracking-[0.06em] sm:text-2xl" style={{ fontFamily: "var(--font-hero-poster), sans-serif" }}>
          Joyeux Noël
          <span className="block text-[13px] font-semibold normal-case tracking-normal" style={{ color: "#F0B429" }}>de la part de toute l&apos;équipe Dri Valé</span>
        </p>
        <PereNoel aria-hidden className="h-28 w-auto sm:h-40" />
      </div>
    </section>
  );
}
