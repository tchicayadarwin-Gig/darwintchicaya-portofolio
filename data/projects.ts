export type Project = {
  slug: string;
  title: string;
  category: "Tunnel Systeme.io" | "Développement Web";
  type: string;
  description: string;
  results: string;
  tags: string[];
  image: string;
  href: string; // À remplacer par le lien réel de la page/du projet
};

export const projects: Project[] = [
  {
    slug: "capture-russell-brunson",
    title: "Page de capture — Événement Russell Brunson",
    category: "Tunnel Systeme.io",
    type: "Page de capture",
    description:
      "Landing page d'inscription conçue pour un événement de Russell Brunson : accroche forte, promesse claire et formulaire réduit au strict nécessaire pour maximiser le taux d'inscription.",
    results: "Structure Hook → Emotion → Logic → Fear appliquée du premier scroll au CTA.",
    tags: ["Systeme.io", "Copywriting", "Lead Generation"],
    image: "/images/projects/capture-russell-brunson.jpg",
    href: "https://toutouguelon.systeme.io/event-russel",
  },
  {
    slug: "vente-complements-alimentaires",
    title: "Page de vente — Compléments alimentaires (ADV Bien-Être)",
    category: "Tunnel Systeme.io",
    type: "Page de vente",
    description:
      "Tunnel de vente complet pour une gamme de produits bien-être naturels : accroche, bénéfices produits, preuve sociale et appel à l'action pensés pour rassurer avant l'achat.",
    results: "Preuve sociale et réassurance intégrées à chaque étape de la page.",
    tags: ["Systeme.io", "E-commerce", "Copywriting"],
    image: "/images/projects/vente-complements.jpg",
    href: "https://toutouguelon.systeme.io/complements-alimentaire",
  },
  {
    slug: "capture-lead-copywriting",
    title: "Page de capture — Lead Copywriting",
    category: "Tunnel Systeme.io",
    type: "Page de capture",
    description:
      "Tunnel dédié à la génération de leads qualifiés pour une formation en copywriting : promesse spécifique, bénéfice immédiat et opt-in optimisé.",
    results: "Ciblage d'une audience qualifiée en amont de la séquence email.",
    tags: ["Systeme.io", "Formation en ligne", "Email Marketing"],
    image: "/images/projects/capture-lead-copywriting.jpg",
    href: "https://guilenemavoungou.systeme.io/lead-copywriting",
  },
  {
    slug: "vente-evenement-copywriting",
    title: "Page de vente — Événement Copywriting",
    category: "Tunnel Systeme.io",
    type: "Page de vente",
    description:
      "Tunnel de vente pour un événement de formation, avec design responsive, éléments de réassurance et structure pensée pour convertir sur mobile comme sur desktop.",
    results: "Design 100% responsive avec éléments de réassurance à chaque section.",
    tags: ["Systeme.io", "Responsive", "Événementiel"],
    image: "/images/projects/vente-evenement-copywriting.jpg",
    href: "https://guilenemavoungou.systeme.io/evenement-copywriting",
  },
  {
    slug: "challenge-transformation",
    title: "Challenge Transformation — Défi corps en 5 jours",
    category: "Tunnel Systeme.io",
    type: "Page de capture / Challenge",
    description:
      "Tunnel Systeme.io pour un challenge gratuit de transformation physique sur 5 jours : preuve sociale chiffrée, programme jour par jour et structure pensée pour maximiser les inscriptions.",
    results: "Preuve sociale forte (8 247 participants, 4.9/5, 92% de réussite) mise en avant dès le premier écran.",
    tags: ["Systeme.io", "Coaching", "Lead Generation"],
    image: "/images/projects/challenge-transformation.jpg",
    href: "https://guilenemavoungou.systeme.io/challenge-transformation",
  },
  {
    slug: "mkl-group",
    title: "MKL-Group — Site vitrine corporate",
    category: "Développement Web",
    type: "Site vitrine",
    description:
      "Site vitrine React.js pour une entreprise, pensé pour présenter l'activité, rassurer les visiteurs et générer des demandes de contact.",
    results: "Développé et déployé de bout en bout (React.js, Netlify).",
    tags: ["React.js", "UI/UX"],
    image: "/images/projects/mkl-group.jpg",
    href: "https://mkl-group.netlify.app",
  },
];
