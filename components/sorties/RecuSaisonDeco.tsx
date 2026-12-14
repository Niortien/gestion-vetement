import type { Saison } from "@/lib/saison";

interface DecoProps {
  saison: Saison;
  /** Thermique 80 mm : noir et blanc uniquement (aucun aplat de couleur, pas de gris clair). */
  mono?: boolean;
}

/** Flocon en 3 traits + barbules : lisible à 12 px, sans remplissage. */
function Flocon({ x, ink }: { x: number; ink: string }) {
  return (
    <g transform={`translate(${x} 9)`} stroke={ink} strokeWidth="1.3" strokeLinecap="round" fill="none">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -7V7M-2.2 -4.6L0 -6.6L2.2 -4.6M-2.2 4.6L0 6.6L2.2 4.6" />
        </g>
      ))}
    </g>
  );
}

function Etincelle({ x, y, r, ink }: { x: number; y: number; r: number; ink: string }) {
  return <path d={`M${x} ${y - r}L${x + r * 0.3} ${y - r * 0.3}L${x + r} ${y}L${x + r * 0.3} ${y + r * 0.3}L${x} ${y + r}L${x - r * 0.3} ${y + r * 0.3}L${x - r} ${y}L${x - r * 0.3} ${y - r * 0.3}Z`} fill={ink} />;
}

/** Au-dessus du nom de la marque : bonnet de Père Noël (Noël) ou feux d'artifice (Nouvel An). */
export function RecuDecoTete({ saison, mono = false }: DecoProps) {
  const ink = mono ? "#000" : "#1F2937";
  if (saison === "noel") {
    const rouge = mono ? "#000" : "#D7263D";
    return (
      <svg role="img" aria-label="Bonnet de Père Noël" viewBox="0 0 64 40" width="48" height="30" style={{ display: "block", margin: "0 auto 2px" }}>
        <path d="M10 33C11 16 24 5 42 6c3 .6 6 4 7 8-5-3-10-3-14 1 7 3 12 10 15 18z" fill={rouge} stroke={ink} strokeWidth="1.4" strokeLinejoin="round" />
        {mono && <path d="M16 28c4-8 10-12 20-12M20 31c5-6 11-9 20-9" stroke="#fff" strokeWidth="1.2" fill="none" strokeLinecap="round" />}
        <rect x="6" y="29" width="52" height="8" rx="4" fill="#fff" stroke={ink} strokeWidth="1.4" />
        <circle cx="50" cy="8" r="5" fill="#fff" stroke={ink} strokeWidth="1.4" />
      </svg>
    );
  }
  const or = mono ? "#000" : "#B7791F";
  return (
    <svg role="img" aria-label="Feux d'artifice" viewBox="0 0 120 40" width="96" height="32" style={{ display: "block", margin: "0 auto 2px" }}>
      {[[60, 18, 13], [24, 24, 8], [96, 24, 8]].map(([cx, cy, r]) => (
        <g key={cx} stroke={or} strokeWidth="1.5" strokeLinecap="round">
          {Array.from({ length: 8 }, (_, i) => {
            const a = (i * Math.PI) / 4;
            return <line key={i} x1={cx + Math.cos(a) * r * 0.45} y1={cy + Math.sin(a) * r * 0.45} x2={cx + Math.cos(a) * r} y2={cy + Math.sin(a) * r} />;
          })}
        </g>
      ))}
      <Etincelle x={40} y={8} r={3.5} ink={ink} />
      <Etincelle x={82} y={9} r={3.5} ink={ink} />
      <Etincelle x={8} y={12} r={2.5} ink={ink} />
      <Etincelle x={112} y={13} r={2.5} ink={ink} />
    </svg>
  );
}

/** Frise sous le message de saison : flocons (Noël) ou étincelles (Nouvel An). */
export function RecuDecoPied({ saison, mono = false }: DecoProps) {
  const ink = mono ? "#000" : saison === "noel" ? "#D7263D" : "#B7791F";
  const xs = [14, 42, 70, 98, 126, 154];
  return (
    <svg aria-hidden viewBox="0 0 168 18" width="140" height="15" style={{ display: "block", margin: "3px auto 0" }}>
      {xs.map((x, i) =>
        saison === "noel" ? (
          <Flocon key={x} x={x} ink={i % 2 === 0 ? ink : mono ? "#000" : "#15803D"} />
        ) : (
          <Etincelle key={x} x={x} y={9} r={i % 2 === 0 ? 6 : 4} ink={ink} />
        ),
      )}
    </svg>
  );
}
