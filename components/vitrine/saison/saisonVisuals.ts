import type { Saison } from "@/lib/saison";

/** Particule décorative : position, taille, durée et décalage déterministes (aucun aléa → rendu stable). */
export interface Particule {
  x: string;
  s: string;
  d: string;
  delay: string;
  dx: string;
  o: string;
}

function genererParticules(n: number, base: { sMin: number; sMax: number; dMin: number; dMax: number }): Particule[] {
  return Array.from({ length: n }, (_, i) => {
    const t = (i * 0.61803398875) % 1;
    const u = (i * 0.7548776662) % 1;
    return {
      x: `${(t * 100).toFixed(1)}%`,
      s: `${(base.sMin + u * (base.sMax - base.sMin)).toFixed(1)}px`,
      d: `${(base.dMin + ((i * 37) % 10) * ((base.dMax - base.dMin) / 10)).toFixed(1)}s`,
      delay: `${-(((i * 53) % 100) / 100) * base.dMax}s`,
      dx: `${((i % 2 === 0 ? 1 : -1) * (14 + ((i * 11) % 40))).toString()}px`,
      o: (0.45 + u * 0.45).toFixed(2),
    };
  });
}

export const FLOCONS: Particule[] = genererParticules(26, { sMin: 3, sMax: 8, dMin: 9, dMax: 18 });
export const ETINCELLES: Particule[] = genererParticules(22, { sMin: 3, sMax: 7, dMin: 6, dMax: 12 });
/** Flocons 3D qui tombent sur toute la vitrine pendant Noël : peu nombreux, lents, assez grands pour être vus. */
export const FLOCONS_SITE: Particule[] = genererParticules(14, { sMin: 12, sMax: 22, dMin: 12, dMax: 22 });

/** Ampoules de la guirlande de Noël (rouge, or, vert en alternance). */
export const AMPOULES: ReadonlyArray<string> = ["#FF4D5E", "#F0B429", "#34D399", "#F0B429", "#FF4D5E", "#34D399"];

export interface SaisonBandeau {
  titre: string;
  texte: string;
  cta: string;
  fond: string;
  accent: string;
}

/** Textes et couleurs du bandeau par saison (contraste texte blanc ≥ 7:1 sur les deux fonds). */
export const BANDEAUX: Record<Saison, SaisonBandeau> = {
  noel: {
    titre: "Joyeux Noël !",
    texte: "Trouve ta tenue de fête avant le 25 décembre, en rayon à Yopougon.",
    cta: "Voir les tenues de fête",
    fond: "linear-gradient(100deg, #7A1422 0%, #5B1730 45%, #14532D 100%)",
    accent: "#F0B429",
  },
  "nouvel-an": {
    titre: "Bonne année !",
    texte: "Nouvelle année, nouveau style : démarre-la avec les pièces du moment.",
    cta: "Voir les nouveautés",
    fond: "linear-gradient(100deg, #2A1B5C 0%, #3B1D78 50%, #5B2A86 100%)",
    accent: "#F0B429",
  },
};
