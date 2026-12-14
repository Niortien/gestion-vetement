"use client";

import Link from "next/link";
import { useSaison } from "@/hooks/useSaison";
import { BouleNoel } from "@/components/common/saison/SaisonArt";
import { NoelImage } from "@/components/common/saison/NoelImage";
import { BANDEAUX } from "./saisonVisuals";

function Etoile({ color }: { color: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden fill={color}>
      <path d="M12 1.5l2.4 7.1 7.1 2.4-7.1 2.4L12 20.5l-2.4-7.1L2.5 11l7.1-2.4L12 1.5z" />
    </svg>
  );
}

/** Boules accrochées au bord haut du bandeau de Noël (position, taille, couleur, visibles dès le mobile ou non). */
const BOULES_BANDEAU = [
  { at: "6%", w: "w-4", c: "#F0B429", mobile: true },
  { at: "22%", w: "w-5", c: "#E9E4DA", mobile: false },
  { at: "38%", w: "w-4", c: "#1FA971", mobile: true },
  { at: "54%", w: "w-5", c: "#F0B429", mobile: false },
  { at: "70%", w: "w-4", c: "#E9E4DA", mobile: false },
] as const;

/** Bandeau de vœux sous le héros : Noël jusqu'au 25 décembre, Nouvel An ensuite. Absent hors période. */
export function SaisonBand() {
  const saison = useSaison();
  if (!saison) return null;
  const b = BANDEAUX[saison];
  const noel = saison === "noel";

  return (
    <section aria-label={b.titre} data-saison={saison} className="relative" style={{ background: b.fond, color: "#FFFFFF" }}>
      {noel && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {BOULES_BANDEAU.map((boule, i) => (
            <BouleNoel
              key={boule.at}
              couleur={boule.c}
              className={`saison-sway absolute top-0 h-auto ${boule.w} ${boule.mobile ? "" : "hidden md:block"}`}
              style={{ left: boule.at, "--d": `${3.5 + i * 0.4}s`, "--delay": `${-i * 0.7}s` } as React.CSSProperties}
            />
          ))}
          <NoelImage nom="renne" className="absolute bottom-0 left-2 hidden h-20 w-auto lg:block" sizes="96px" />
          <NoelImage nom="cadeau" className="absolute bottom-1 left-24 hidden h-10 w-auto lg:block" sizes="48px" />
          <NoelImage nom="cadeau" className="absolute bottom-2 right-3 h-9 w-auto sm:hidden" sizes="48px" />
          <NoelImage nom="pereNoel" className="saison-bob absolute bottom-10 right-3 h-16 w-auto sm:-top-12 sm:bottom-auto sm:right-4 sm:h-32 lg:right-10" sizes="128px" />
        </div>
      )}
      <div
        className={`relative mx-auto flex max-w-[1280px] flex-col items-start gap-3 px-5 py-5 md:flex-row md:items-center md:gap-6 md:px-8 ${noel ? "pr-24 sm:pr-40 lg:pl-40 lg:pr-48" : ""}`}
      >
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
