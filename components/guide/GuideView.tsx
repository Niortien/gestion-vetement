"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Accordion, AccordionItem, Button, Input } from "@heroui/react";
import { IconArrowRight, IconBulb, IconSearch } from "@tabler/icons-react";
import { PageHero } from "@/components/common/PageHero";
import { PageWrapper } from "@/components/common/PageWrapper";
import { useAuthStore } from "@/stores/authStore";
import { GuideVideoPlayer } from "./GuideVideoPlayer";
import {
  BONNES_PRATIQUES,
  GUIDE_CHAPITRES,
  JOURNEE_TYPE,
  VIDEO_JOURNEE_TYPE,
  type GuideChapitre,
  type GuideGroupe,
} from "./guideContent";

const GROUPES: GuideGroupe[] = ["Opérations", "Catalogue", "Pilotage", "Administration"];
const CARD = "rounded-[22px] bg-surface p-5 shadow-[0_0_0_1px_var(--color-border)]";

function normaliser(texte: string): string {
  return texte.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function correspond(section: GuideChapitre, requete: string): boolean {
  if (!requete) return true;
  const foin = normaliser([section.titre, section.resume, ...section.etapes, ...section.astuces].join(" "));
  return foin.includes(normaliser(requete));
}

function Etapes({ section }: { section: GuideChapitre }) {
  return (
    <ol className="flex list-decimal flex-col gap-2 pl-5 text-[14px] leading-relaxed text-text">
      {section.etapes.map((e) => (
        <li key={e}>{e}</li>
      ))}
    </ol>
  );
}

function SectionContenu({ section }: { section: GuideChapitre }) {
  return (
    <div className="flex flex-col gap-4 pb-3">
      {section.video ? (
        <>
          <GuideVideoPlayer video={section.video} titre={section.titre} />
          <Accordion variant="light" isCompact className="px-0">
            <AccordionItem key="etapes" aria-label="Voir les étapes écrites" title={<span className="text-[13px] font-semibold text-text-muted">Voir les étapes écrites</span>}>
              <Etapes section={section} />
            </AccordionItem>
          </Accordion>
        </>
      ) : (
        <Etapes section={section} />
      )}
      {section.astuces.length > 0 && (
        <div className="rounded-2xl bg-accent-dim p-3.5">
          <p className="flex items-center gap-1.5 text-[13px] font-bold text-text">
            <IconBulb size={16} aria-hidden /> À savoir
          </p>
          <ul className="mt-1.5 flex list-disc flex-col gap-1 pl-5 text-[13px] leading-relaxed text-text-muted">
            {section.astuces.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      )}
      <div>
        <Button as={Link} href={section.href} size="sm" radius="full" variant="flat" endContent={<IconArrowRight size={16} aria-hidden />}>
          Ouvrir {section.titre.split(" (")[0]}
        </Button>
      </div>
    </div>
  );
}

/** Guide d'utilisation de l'ERP : journée type, un chapitre par écran, bonnes pratiques. */
export function GuideView() {
  const isAdmin = useAuthStore((s) => s.user?.role === "ADMIN");
  const [requete, setRequete] = useState("");

  const sections = useMemo(
    () => GUIDE_CHAPITRES.filter((s) => (isAdmin || !s.adminSeulement) && correspond(s, requete)),
    [isAdmin, requete],
  );

  return (
    <PageWrapper>
      <PageHero
        eyebrow="Aide"
        title="Guide d'utilisation"
        description="Tout ce qu'il faut savoir pour tenir vos boutiques avec l'atelier : la journée type, puis un chapitre par écran."
      />

      <section aria-labelledby="journee-titre" className={CARD}>
        <h2 id="journee-titre" className="font-display text-xl font-bold text-text">Une journée en cinq étapes</h2>
        <div className="mt-4 max-w-2xl">
          <GuideVideoPlayer video={VIDEO_JOURNEE_TYPE} titre="Une journée en cinq étapes" />
        </div>
        <ol className="mt-4 grid gap-3 md:grid-cols-5">
          {JOURNEE_TYPE.map((e, i) => (
            <li key={e.titre} className="flex flex-col gap-1.5 rounded-2xl bg-surface-high p-3.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[13px] font-bold text-on-accent" aria-hidden>
                {i + 1}
              </span>
              <Link href={e.href} className="text-[14px] font-bold text-text underline-offset-4 hover:underline focus-visible:underline">
                {e.titre}
              </Link>
              <p className="text-[12.5px] leading-snug text-text-muted">{e.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="max-w-md">
        <Input
          aria-label="Chercher dans le guide"
          placeholder="Chercher : remise, stock, clôture…"
          value={requete}
          onValueChange={setRequete}
          isClearable
          startContent={<IconSearch size={18} aria-hidden />}
        />
      </div>

      {sections.length === 0 && (
        <p role="status" className="text-[14px] text-text-muted">Aucun chapitre ne correspond à « {requete} ».</p>
      )}

      {GROUPES.map((groupe) => {
        const items = sections.filter((s) => s.groupe === groupe);
        if (items.length === 0) return null;
        return (
          <section key={groupe} aria-labelledby={`groupe-${groupe}`} className="flex flex-col gap-2.5">
            <h2 id={`groupe-${groupe}`} className="text-[13px] font-bold uppercase tracking-[0.14em] text-text-muted">{groupe}</h2>
            <Accordion variant="splitted" selectionMode="multiple" key={requete ? "recherche" : "normal"} defaultSelectedKeys={requete ? "all" : []}>
              {items.map((s) => (
                <AccordionItem
                  key={s.id}
                  aria-label={s.titre}
                  title={<span className="text-[16px] font-bold text-text">{s.titre}</span>}
                  subtitle={<span className="text-[13px] text-text-muted">{s.resume}</span>}
                  startContent={<s.icon size={22} aria-hidden className="text-text" />}
                  classNames={{ base: "!bg-surface shadow-[0_0_0_1px_var(--color-border)]", trigger: "min-h-14 py-3" }}
                >
                  <SectionContenu section={s} />
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        );
      })}

      <section aria-labelledby="pratiques-titre" className={CARD}>
        <h2 id="pratiques-titre" className="font-display text-xl font-bold text-text">Pour bien gérer vos boutiques</h2>
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          {BONNES_PRATIQUES.map((p) => (
            <li key={p} className="flex gap-2.5 text-[14px] leading-snug text-text">
              <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
              {p}
            </li>
          ))}
        </ul>
      </section>
    </PageWrapper>
  );
}
