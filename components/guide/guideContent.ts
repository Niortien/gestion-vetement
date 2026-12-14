import type { Icon } from "@tabler/icons-react";
import {
  IconActivity,
  IconBoxSeam,
  IconBuildingStore,
  IconCategory2,
  IconChartDots3,
  IconCoin,
  IconHanger,
  IconLayoutDashboard,
  IconPackageExport,
  IconPackageImport,
  IconPhoto,
  IconReportMoney,
  IconRosetteDiscount,
  IconShieldLock,
  IconUsers,
} from "@tabler/icons-react";

export type GuideGroupe = "Opérations" | "Catalogue" | "Pilotage" | "Administration";

/** Vidéo courte d'un chapitre : fichier MP4 déposé dans `public/guide/videos/` (ou URL absolue). */
export interface GuideVideo {
  src: string;
  /** Image affichée avant la lecture (optionnelle). */
  poster?: string;
  /** Durée annoncée, ex. « 45 s ». */
  duree?: string;
}

/** Durées réelles des vidéos rendues. */
const DUREES_VIDEOS: Record<string, string> = {
  caisse: "31 s", sorties: "36 s", entrees: "33 s", stock: "26 s", produits: "33 s", promotions: "28 s",
};

/** Convention : la vidéo du chapitre `caisse` est `public/guide/videos/caisse.mp4`. */
export const videoDuChapitre = (id: string): GuideVideo => ({
  src: `/guide/videos/${id}.mp4`,
  duree: DUREES_VIDEOS[id],
});

export const VIDEO_JOURNEE_TYPE: GuideVideo = { src: "/guide/videos/journee-type.mp4", duree: "36 s" };

export interface GuideSection {
  id: string;
  groupe: GuideGroupe;
  titre: string;
  /** Une phrase : à quoi sert l'écran. */
  resume: string;
  href: string;
  icon: Icon;
  etapes: string[];
  astuces: string[];
  /** Section réservée aux administrateurs de la boutique. */
  adminSeulement?: boolean;
}

export interface GuideEtape {
  titre: string;
  detail: string;
  href: string;
}

/** La journée type d'une boutique, dans l'ordre. */
export const JOURNEE_TYPE: GuideEtape[] = [
  { titre: "Ouvrir la caisse", detail: "Rien ne s'enregistre tant que la session de caisse n'est pas ouverte.", href: "/caisse" },
  { titre: "Regarder le stock", detail: "Repérez les variantes sous le seuil d'alerte avant l'ouverture.", href: "/stock" },
  { titre: "Enregistrer les ventes", detail: "Une vente = une sortie de type Vente, avec le mode de paiement et le reçu.", href: "/sorties" },
  { titre: "Réceptionner la marchandise", detail: "Chaque arrivage se saisit en Entrée : le stock se met à jour aussitôt.", href: "/entrees" },
  { titre: "Clôturer la journée", detail: "Comptez la caisse, puis clôturez la session pour figer les recettes.", href: "/caisse" },
];

export const GUIDE_SECTIONS: GuideSection[] = [
  {
    id: "caisse",
    groupe: "Opérations",
    titre: "Caisse",
    resume: "Les ventes de l'équipe arrivent ici en direct. La session de caisse encadre la journée.",
    href: "/caisse",
    icon: IconCoin,
    etapes: [
      "Ouvrez la session de caisse au début de la journée (écran « Prêt pour la journée ? »).",
      "Suivez les transactions en direct, les recettes du jour et la répartition par mode de paiement.",
      "En fin de journée, comptez l'argent puis clôturez la session.",
      "L'historique des sessions permet de rouvrir le détail d'une journée passée.",
    ],
    astuces: [
      "Clôturez chaque soir : une session laissée ouverte mélange les recettes de plusieurs jours.",
      "Comparez le montant à déposer affiché avec l'argent réellement compté.",
    ],
  },
  {
    id: "sorties",
    groupe: "Opérations",
    titre: "Sorties (ventes et pertes)",
    resume: "Chaque sortie diminue le stock et garde sa référence : ventes, pertes, dons, retours fournisseur, dépenses.",
    href: "/sorties",
    icon: IconPackageExport,
    etapes: [
      "Choisissez le type de sortie : Vente, Perte, Don, Retour fournisseur ou Dépense.",
      "Ajoutez les articles : produit, taille et couleur (variante) puis la quantité.",
      "Pour une vente, appliquez si besoin une remise (en montant ou en pourcentage), elle ne peut pas dépasser le total.",
      "Choisissez le mode de paiement (espèces, Wave, Orange Money, MTN Money, carte). En espèces, saisissez le montant reçu : la monnaie à rendre est calculée.",
      "Validez, puis imprimez le reçu client (ticket 80 mm) ou affichez-le à l'écran.",
    ],
    astuces: [
      "Ne saisissez jamais une perte comme une vente : les recettes et le bénéfice en seraient faussés.",
      "Gardez la référence du paiement mobile (Wave, Orange Money, MTN Money) : elle apparaît sur le reçu.",
    ],
  },
  {
    id: "entrees",
    groupe: "Opérations",
    titre: "Entrées (réapprovisionnement)",
    resume: "Chaque réception de marchandise, avec son fournisseur et son coût. Le stock se met à jour à l'enregistrement.",
    href: "/entrees",
    icon: IconPackageImport,
    etapes: [
      "Ouvrez la saisie d'une entrée et indiquez le fournisseur.",
      "Ajoutez les articles reçus (variante et quantité) avec leur coût d'achat.",
      "Si le produit n'existe pas encore, créez-le depuis cet écran.",
      "Enregistrez : les quantités sont ajoutées au stock immédiatement.",
    ],
    astuces: [
      "Saisissez le coût réel : c'est lui qui permet de calculer le bénéfice.",
      "Enregistrez l'entrée le jour de la réception, pas plus tard.",
    ],
  },
  {
    id: "stock",
    groupe: "Opérations",
    titre: "Stock",
    resume: "Ce qui est en rayon, variante par variante, avec un repère au seuil d'alerte.",
    href: "/stock",
    icon: IconBoxSeam,
    etapes: [
      "Parcourez le niveau de chaque variante : la barre est pleine à trois fois le seuil d'alerte.",
      "Le repère noir de la barre marque le seuil d'alerte : en dessous, il faut réapprovisionner.",
      "Consultez le panneau d'alertes pour voir en priorité ce qui manque.",
    ],
    astuces: [
      "Un stock qui ne correspond pas au rayon vient presque toujours d'une vente ou d'une entrée non saisie.",
      "Faites un tour du rayon régulièrement et comparez avec l'écran.",
    ],
  },
  {
    id: "produits",
    groupe: "Catalogue",
    titre: "Produits",
    resume: "Ce qui est actif ici apparaît sur la vitrine. Ouvrez un produit pour modifier sa fiche.",
    href: "/produits",
    icon: IconHanger,
    etapes: [
      "Recherchez un produit ou créez-en un nouveau.",
      "Renseignez le nom, la catégorie, les prix et les photos.",
      "Ajoutez les variantes (taille et couleur) avec leur stock et leur seuil d'alerte.",
      "Activez ou désactivez le produit pour le montrer ou le retirer de la vitrine.",
    ],
    astuces: [
      "Une bonne photo vend : ajoutez-en plusieurs, la première sert de vignette.",
      "Désactivez un produit épuisé plutôt que de le supprimer, pour garder son historique.",
    ],
  },
  {
    id: "categories",
    groupe: "Catalogue",
    titre: "Catégories",
    resume: "Les rayons de la boutique et de la vitrine.",
    href: "/admin/categories",
    icon: IconCategory2,
    etapes: [
      "Créez les catégories qui correspondent à vos rayons (vêtements, sneakers, accessoires…).",
      "Rattachez chaque produit à sa catégorie depuis sa fiche.",
    ],
    astuces: ["Gardez peu de catégories, avec des noms que vos clients emploient."],
  },
  {
    id: "promotions",
    groupe: "Catalogue",
    titre: "Promotions",
    resume: "Le prix barré affiché sur la vitrine est toujours le vrai prix de vente.",
    href: "/promotions",
    icon: IconRosetteDiscount,
    etapes: [
      "Activez la promotion d'un produit avec l'interrupteur.",
      "Fixez le prix promotionnel : la réduction en pourcentage est calculée pour vous.",
      "La vitrine affiche aussitôt le nouveau prix.",
    ],
    astuces: ["Désactivez la promotion à la fin de l'opération pour revenir au prix normal."],
  },
  {
    id: "dashboard",
    groupe: "Pilotage",
    titre: "Tableau de bord",
    resume: "La vue d'ensemble de la journée de la boutique.",
    href: "/dashboard",
    icon: IconLayoutDashboard,
    etapes: ["Consultez les indicateurs du jour dès l'ouverture.", "Suivez l'évolution pendant la journée."],
    astuces: ["Commencez toujours la journée par cet écran."],
  },
  {
    id: "activite",
    groupe: "Pilotage",
    titre: "Activité",
    resume: "Ce qui s'est passé sur la période choisie : ventes, mouvements, recettes.",
    href: "/activite",
    icon: IconActivity,
    etapes: ["Choisissez la période avec le filtre en haut de l'écran.", "Parcourez les mouvements et les totaux."],
    astuces: ["Les dates suivent l'heure d'Abidjan, quel que soit le réglage de votre appareil."],
  },
  {
    id: "hebdo",
    groupe: "Pilotage",
    titre: "Recette hebdomadaire",
    resume: "Les recettes regroupées par semaine pour comparer vos résultats.",
    href: "/activite/hebdomadaire",
    icon: IconReportMoney,
    etapes: ["Ouvrez l'écran et comparez les semaines entre elles."],
    astuces: ["Utilisez-le chaque lundi pour faire le point de la semaine écoulée."],
  },
  {
    id: "analyse",
    groupe: "Pilotage",
    titre: "Analyse",
    resume: "Quand les clients achètent et ce que cela implique pour la boutique, calculé sur les ventes réelles.",
    href: "/analyse",
    icon: IconChartDots3,
    etapes: ["Lisez les moments forts de vente et les conseils associés.", "Adaptez les horaires, le stock et les promotions en conséquence."],
    astuces: ["Les ventes annulées ne sont pas comptées."],
  },
  {
    id: "boutiques",
    groupe: "Administration",
    titre: "Boutiques",
    resume: "Les points de vente : adresse, ville et numéro WhatsApp utilisé pour les commandes de la vitrine.",
    href: "/admin/boutiques",
    icon: IconBuildingStore,
    etapes: ["Vérifiez l'adresse et le numéro WhatsApp de chaque boutique.", "Mettez-les à jour dès qu'ils changent."],
    astuces: ["Un numéro WhatsApp faux, ce sont des commandes perdues."],
    adminSeulement: true,
  },
  {
    id: "utilisateurs",
    groupe: "Administration",
    titre: "Utilisateurs (administrateurs et vendeurs)",
    resume: "Comptes administrateurs et vendeurs, rattachés chacun à une boutique.",
    href: "/admin/utilisateurs",
    icon: IconUsers,
    etapes: ["Créez un compte par personne et rattachez-le à sa boutique.", "Choisissez son rôle : administrateur ou vendeur."],
    astuces: ["Un compte par personne, jamais de compte partagé : le journal d'audit sait ainsi qui a fait quoi."],
    adminSeulement: true,
  },
  {
    id: "photos",
    groupe: "Administration",
    titre: "Photos clients",
    resume: "Les photos envoyées par vos clients : triez-les, puis publiez les meilleures sur le lookbook de la vitrine.",
    href: "/admin/photos-clients",
    icon: IconPhoto,
    etapes: ["Parcourez les photos reçues.", "Publiez les meilleures sur le lookbook et retirez les autres."],
    astuces: ["Publiez uniquement des photos dont le client est d'accord."],
    adminSeulement: true,
  },
  {
    id: "audit",
    groupe: "Administration",
    titre: "Journal d'audit",
    resume: "Qui a fait quoi, et à quelle heure : connexions, ventes, caisse, stock, produits, équipe.",
    href: "/admin/audit",
    icon: IconShieldLock,
    etapes: ["Filtrez par période ou par action.", "Les actions à risque sont signalées : vérifiez-les en priorité."],
    astuces: ["En cas d'écart de caisse ou de stock, commencez par ce journal."],
    adminSeulement: true,
  },
];

export const BONNES_PRATIQUES: string[] = [
  "Ouvrez la caisse le matin et clôturez-la chaque soir.",
  "Saisissez chaque vente, perte ou entrée le jour même : le stock reste fiable.",
  "Un compte par personne : ne partagez jamais votre mot de passe.",
  "Vérifiez les alertes de stock avant l'ouverture.",
  "Tenez les prix et les photos à jour : la vitrine affiche ce que vous saisissez ici.",
  "Déconnectez-vous en quittant un poste partagé.",
];

/** Chapitres qui ont une vidéo dans `public/guide/videos/` (même nom que l'id du chapitre). */
const CHAPITRES_AVEC_VIDEO = new Set(["caisse", "sorties", "entrees", "stock", "produits", "promotions"]);

export interface GuideChapitre extends GuideSection {
  video?: GuideVideo;
}

export const GUIDE_CHAPITRES: GuideChapitre[] = GUIDE_SECTIONS.map((s) => ({
  ...s,
  video: CHAPITRES_AVEC_VIDEO.has(s.id) ? videoDuChapitre(s.id) : undefined,
}));
