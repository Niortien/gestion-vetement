"use client";

import { useState } from "react";
import type { GuideVideo } from "./guideContent";

interface GuideVideoPlayerProps {
  video: GuideVideo;
  /** Titre lu par les lecteurs d'écran. */
  titre: string;
}

/**
 * Lecteur de vidéo explicative. Chargé seulement à l'ouverture du chapitre (métadonnées uniquement, pas de
 * lecture automatique). Si le fichier est absent ou illisible, le lecteur disparaît : les étapes écrites suffisent.
 */
export function GuideVideoPlayer({ video, titre }: GuideVideoPlayerProps) {
  const [indisponible, setIndisponible] = useState(false);
  if (indisponible) return null;

  return (
    <figure className="overflow-hidden rounded-2xl bg-black shadow-[0_0_0_1px_var(--color-border)]">
      <video
        controls
        playsInline
        preload="metadata"
        poster={video.poster}
        aria-label={`Vidéo : ${titre}`}
        onError={() => setIndisponible(true)}
        className="aspect-video w-full bg-black"
      >
        <source src={video.src} type="video/mp4" onError={() => setIndisponible(true)} />
        Votre navigateur ne lit pas cette vidéo. Les étapes écrites sont juste en dessous.
      </video>
      {video.duree && (
        <figcaption className="px-3.5 py-2 text-[12px] font-semibold text-white/80">Vidéo · {video.duree}</figcaption>
      )}
    </figure>
  );
}
