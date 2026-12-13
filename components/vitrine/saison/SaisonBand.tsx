"use client";

import Link from "next/link";
import { useSaison } from "@/hooks/useSaison";
import { BANDEAUX } from "./saisonVisuals";
import { BouleNoel, PereNoel, Renne } from "./SaisonArt";

function Etoile({ color }: { color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill={color}>
      <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4L12 1.5z" />
    </svg>
  );
}

/** Bandeau de vœux sous le héros : Noël jusqu'au 25 décembre, Nouvel An ensuite. Absent hors période. */
export function SaisonBand() {
  const saison = useSaison();
  if (!saison) return null;
  const b = BANDEAUX[saison];

  return (
    <section aria-label={b.titre} data-saison={saison} className="relative" style={{ background: b.fond, color: "#FFFFFF" }}>
      {saison === "noel" && (
        <>
          <Renne aria-hidden className="pointer-events-none absolute bottom-0 left-1 hidden h-20 w-auto lg:block" />
          <PereNoel aria-hidden className="pointer-events-none absolute -top-14 right-2 z-10 hidden h-36 w-auto sm:block lg:right-8" />
          <BouleNoel aria-hidden couleur="#F0B429" className="saison-sway pointer-events-none absolute right-40 top-0 hidden h-auto w-5 lg:block" />
        </>
      )}
      <div className={`mx-auto flex max-w-[1280px] flex-col items-start gap-3 px-5 py-5 md:flex-row md:items-center md:gap-6 md:px-8 ${saison === "noel" ? "lg:pl-40 sm:pr-32 lg:pr-48" : ""}`}>
        <span className="flex shrink-0 items-center gap-2.5">
          <Etoile color={b.accent} />
          <strong className="text-xl font-extrabold uppercase tracking-[0.06em]" style={{ fontFamily: "var(--font-hero-poster), sans-serif" }}>
            {b.titre}
          </strong>
        </span>
        <p className="text-[15px] leading-snug md:flex-1" style={{ color: "#F5F5F4" }}>{b.texte}</p>
        <Link
          href="/catalogue"
          className="inline-flex min-h-11 items-center rounded-full px-5 text-[13px] font-bold uppercase tracking-[0.08em] outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          style={{ backgroundColor: b.accent, color: "#0C0C0E" }}
        >
          {b.cta}
        </Link>
      </div>
    </section>
  );
}
