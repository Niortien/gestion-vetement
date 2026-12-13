import type { SVGProps } from "react";

type ArtProps = SVGProps<SVGSVGElement>;

/** Chapeau de Noël (bonnet rouge, bordure et pompon blancs). */
export function ChapeauNoel(props: ArtProps) {
  return (
    <svg viewBox="0 0 64 52" aria-hidden focusable="false" {...props}>
      <path d="M8 40C10 18 26 4 46 6c4 1 7 5 8 10-6-4-12-4-17 1 8 4 14 12 17 23z" fill="#D7263D" />
      <path d="M14 30c6-12 16-18 30-17" fill="none" stroke="#FF6B7D" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <rect x="4" y="36" width="56" height="12" rx="6" fill="#FFFFFF" />
      <circle cx="52" cy="9" r="6.5" fill="#FFFFFF" />
    </svg>
  );
}

/** Boule de Noël suspendue : culot doré, rayure et reflet. `couleur` pilote le corps de la boule. */
export function BouleNoel({ couleur = "#D7263D", ...props }: ArtProps & { couleur?: string }) {
  return (
    <svg viewBox="0 0 40 60" aria-hidden focusable="false" {...props}>
      <rect x="17.5" y="0" width="1.6" height="12" fill="rgba(245,245,244,0.6)" />
      <rect x="14" y="10" width="10" height="7" rx="2" fill="#F0B429" />
      <circle cx="19" cy="37" r="19" fill={couleur} />
      <path d="M2.5 33c10 6 24 6 33 0M3 41c10 6 23 6 32 0" fill="none" stroke="#F0B429" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
      <ellipse cx="12" cy="28" rx="4" ry="7" fill="#fff" opacity="0.35" transform="rotate(25 12 28)" />
    </svg>
  );
}

/** Père Noël de face, bras levé, sac de cadeaux. */
export function PereNoel(props: ArtProps) {
  return (
    <svg viewBox="0 0 140 190" aria-hidden focusable="false" {...props}>
      <ellipse cx="70" cy="184" rx="42" ry="5" fill="#000" opacity="0.18" />
      <rect x="42" y="150" width="20" height="30" rx="6" fill="#1F1B24" />
      <rect x="78" y="150" width="20" height="30" rx="6" fill="#1F1B24" />
      <path d="M34 178h30v6H30zM76 178h30v6H76z" fill="#1F1B24" />
      <path d="M36 86c0-14 14-24 34-24s34 10 34 24l8 72H28z" fill="#D7263D" />
      <path d="M62 62h16l6 100H56z" fill="#F7F7F5" opacity="0.95" />
      <rect x="30" y="118" width="80" height="12" fill="#1F1B24" />
      <rect x="62" y="116" width="16" height="16" rx="2" fill="#F0B429" />
      <rect x="62" y="120" width="16" height="8" rx="1" fill="#1F1B24" />
      <path d="M104 92c10-10 18-26 22-44" fill="none" stroke="#D7263D" strokeWidth="15" strokeLinecap="round" />
      <circle cx="127" cy="44" r="8" fill="#F7F7F5" />
      <path d="M36 92c-10 8-16 22-14 36" fill="none" stroke="#D7263D" strokeWidth="15" strokeLinecap="round" />
      <circle cx="22" cy="130" r="8" fill="#F7F7F5" />
      <circle cx="70" cy="44" r="23" fill="#F5C9A3" />
      <path d="M44 46c0 30 12 46 26 46s26-16 26-46c-8 8-18 12-26 12s-18-4-26-12z" fill="#F7F7F5" />
      <path d="M58 60c6 5 18 5 24 0-3 8-8 10-12 10s-9-2-12-10z" fill="#F7F7F5" stroke="#E2E2DE" strokeWidth="1" />
      <circle cx="61" cy="43" r="2.6" fill="#1F1B24" />
      <circle cx="79" cy="43" r="2.6" fill="#1F1B24" />
      <circle cx="70" cy="51" r="4.5" fill="#E8836F" />
      <path d="M52 36c4-4 9-5 12-3M88 36c-4-4-9-5-12-3" stroke="#F7F7F5" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M44 34C46 12 62 2 80 4c10 2 16 8 16 18-8-4-14-3-20 2 8 4 14 8 20 14-16 2-36 2-52-4z" fill="#D7263D" />
      <rect x="42" y="30" width="56" height="12" rx="6" fill="#F7F7F5" />
      <circle cx="94" cy="12" r="7" fill="#F7F7F5" />
    </svg>
  );
}

/** Renne de profil (bois, nez rouge). `nezLumineux` ajoute un halo au nez. */
export function Renne(props: ArtProps) {
  return (
    <svg viewBox="0 0 150 130" aria-hidden focusable="false" {...props}>
      <ellipse cx="70" cy="126" rx="48" ry="4" fill="#000" opacity="0.18" />
      <path d="M44 84v38M60 86v36M94 84v38M108 82v40" stroke="#6B4423" strokeWidth="8" strokeLinecap="round" />
      <path d="M44 122h0M60 122h0M94 122h0M108 122h0" stroke="#2A1A0E" strokeWidth="9" strokeLinecap="round" />
      <path d="M118 66c10-2 14-8 14-14" stroke="#8B5A2B" strokeWidth="7" strokeLinecap="round" fill="none" />
      <ellipse cx="78" cy="76" rx="42" ry="24" fill="#8B5A2B" />
      <ellipse cx="74" cy="88" rx="26" ry="9" fill="#E9D3B4" opacity="0.8" />
      <path d="M34 66c-4-18 0-34 10-44l16 10c-8 8-8 22-6 40z" fill="#8B5A2B" />
      <ellipse cx="38" cy="22" rx="17" ry="13" fill="#8B5A2B" transform="rotate(-20 38 22)" />
      <ellipse cx="24" cy="26" rx="8" ry="7" fill="#E9D3B4" />
      <circle cx="17" cy="25" r="5" fill="#E5384F" />
      <circle cx="17" cy="25" r="9" fill="#E5384F" opacity="0.28" />
      <circle cx="40" cy="17" r="2.4" fill="#1F1B24" />
      <path d="M36 10 28 2M30 9l-9-3M50 10l6-10M54 4l9-3M44 9l-2-9M58 8l9 2" stroke="#E9D3B4" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M46 8c2-8 6-8 6-8" stroke="#E9D3B4" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M52 34c10 8 24 10 36 6" stroke="#D7263D" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="56" cy="38" r="3.4" fill="#F0B429" />
    </svg>
  );
}
