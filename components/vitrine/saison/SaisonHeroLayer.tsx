"use client";

import type { CSSProperties } from "react";
import { useSaison } from "@/hooks/useSaison";
import { NoelImage } from "@/components/common/saison/NoelImage";
import { AMPOULES, ETINCELLES, FLOCONS, type Particule } from "./saisonVisuals";

type VarStyle = CSSProperties & Record<`--${string}`, string>;

const styleParticule = (p: Particule): VarStyle => ({
  "--x": p.x, "--s": p.s, "--d": p.d, "--delay": p.delay, "--dx": p.dx, "--o": p.o,
});

function Guirlande() {
  return (
    <svg aria-hidden viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-10 w-full md:h-12">
      <path d="M0 6 Q150 44 300 8 T600 8 T900 8 T1200 6" fill="none" stroke="rgba(245,245,244,0.28)" strokeWidth="1.5" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = 40 + i * 92;
        const y = 8 + 22 * Math.abs(Math.sin((i * Math.PI) / 3.2)) * 0.9;
        const c = AMPOULES[i % AMPOULES.length];
        return (
          <g key={i} className="saison-bulb" style={{ "--d": `${2 + (i % 4) * 0.5}s`, "--delay": `${-i * 0.37}s`, transformOrigin: `${x}px ${y}px` } as VarStyle}>
            <circle cx={x} cy={y + 5} r="9" fill={c} opacity="0.22" />
            <circle cx={x} cy={y + 5} r="4.5" fill={c} />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Décor festif du héros d'accueil (fond, derrière le contenu) : guirlande lumineuse, neige et renne à Noël,
 * étincelles dorées au Nouvel An. Rien n'est rendu hors période, ni côté serveur.
 */
export function SaisonHeroLayer() {
  const saison = useSaison();
  if (!saison) return null;

  const noel = saison === "noel";
  return (
    <div aria-hidden data-saison={saison} className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: noel
            ? "radial-gradient(55% 50% at 15% 10%, rgba(220,38,38,0.22), transparent 70%), radial-gradient(50% 50% at 90% 85%, rgba(22,163,74,0.2), transparent 70%)"
            : "radial-gradient(55% 50% at 80% 8%, rgba(240,180,41,0.24), transparent 70%), radial-gradient(55% 55% at 8% 90%, rgba(139,92,246,0.26), transparent 70%)",
        }}
      />
      {noel && <Guirlande />}
      {noel && (
        <div className="absolute bottom-16 right-2 hidden items-end gap-1 xl:flex">
          <NoelImage nom="cadeau" className="h-12 w-auto" sizes="56px" />
          <NoelImage nom="renne" className="h-28 w-auto -scale-x-100" sizes="128px" />
        </div>
      )}
      {noel
        ? FLOCONS.map((p, i) => <span key={i} className="saison-flake" style={styleParticule(p)} />)
        : ETINCELLES.map((p, i) => (
            <span key={i} className="saison-spark rotate-45" style={{ ...styleParticule(p), backgroundColor: i % 3 === 0 ? "#F5F5F4" : "#F0B429", borderRadius: 1 }} />
          ))}
    </div>
  );
}
