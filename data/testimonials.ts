export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number; // sur 5
};

/**
 * ⚠️ Contenu à remplacer par de vrais retours clients (avec leur accord).
 * La structure et le design suivent la maquette fournie : note en étoiles,
 * citation, avatar/initiale, nom et badge "Vérifié".
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "Mon tunnel était en ligne en une semaine, et déjà mieux structuré que ce que j'avais depuis 2 ans.",
    author: "Aïssatou D.",
    role: "Coach en développement personnel",
    rating: 5,
  },
  {
    id: "t2",
    quote: "Enfin une page de vente qui explique clairement pourquoi on doit acheter maintenant.",
    author: "Moussa K.",
    role: "E-commerce, compléments naturels",
    rating: 5,
  },
  {
    id: "t3",
    quote: "Darwin a compris mon offre en un appel et l'a traduite en tunnel qui convertit.",
    author: "Fatou S.",
    role: "Formatrice en ligne",
    rating: 5,
  },
  {
    id: "t4",
    quote: "Le mix développeur + copywriter fait toute la différence : le design sert vraiment la conversion.",
    author: "Cheikh N.",
    role: "Fondateur, SaaS B2B",
    rating: 5,
  },
  {
    id: "t5",
    quote: "Réactif, méthodique, et honnête sur ce qui allait marcher ou non. Rare.",
    author: "Aminata B.",
    role: "Consultante RH",
    rating: 5,
  },
  {
    id: "t6",
    quote: "Ma séquence email tourne toute seule maintenant, et elle vend pendant que je dors.",
    author: "Ibrahima T.",
    role: "Infopreneur",
    rating: 5,
  },
];
