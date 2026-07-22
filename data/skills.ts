export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Funnel Building",
    items: [
      "Systeme.io (expert)",
      "Pages de capture",
      "Pages de vente",
      "Tunnels de vente complets",
      "Copywriting — méthode Russell Brunson",
      "Email marketing & automatisations",
      "Media Buying / Meta Ads",
    ],
  },
  {
    title: "Développement Web",
    items: ["HTML5 / CSS3", "JavaScript / TypeScript", "React.js", "Next.js", "Bootstrap", "Tailwind CSS"],
  },
  {
    title: "Outils",
    items: ["Git & GitHub", "Vercel", "Canva"],
  },
];

export const languages = [
  { label: "Français", level: "Natif" },
  { label: "Anglais", level: "Professionnel" },
];
