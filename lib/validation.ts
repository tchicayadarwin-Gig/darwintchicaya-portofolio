import { z } from "zod";

/**
 * Schémas de validation côté serveur — source de vérité unique.
 * Toute donnée entrante (formulaire devis / audit) doit passer par ici
 * avant d'être traitée ou envoyée par email.
 */

const name = z
  .string()
  .trim()
  .min(2, "Le nom doit contenir au moins 2 caractères.")
  .max(80, "Le nom ne peut pas dépasser 80 caractères.")
  .regex(/^[\p{L}\s'-]+$/u, "Le nom contient des caractères non autorisés.");

const email = z
  .string()
  .trim()
  .toLowerCase()
  .min(5, "L'email est trop court.")
  .max(120, "L'email est trop long.")
  .email("Veuillez saisir une adresse email valide.");

const phone = z
  .string()
  .trim()
  .max(30, "Le numéro est trop long.")
  .regex(/^[0-9+\s().-]*$/, "Le numéro contient des caractères non autorisés.")
  .optional()
  .or(z.literal(""));

const url = z
  .string()
  .trim()
  .max(300, "Le lien est trop long.")
  .refine((val) => {
    try {
      const u = new URL(val);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }, "Veuillez saisir une URL valide, commençant par http:// ou https://");

const message = z
  .string()
  .trim()
  .min(20, "Merci de décrire votre besoin en au moins 20 caractères.")
  .max(3000, "Le message ne peut pas dépasser 3000 caractères.");

const budgetOptions = ["< 200 000 FCFA", "200 000 - 500 000 FCFA", "500 000 - 1 000 000 FCFA", "> 1 000 000 FCFA", "À discuter"] as const;

const projectTypeOptions = ["Tunnel de vente Systeme.io", "Développement web (React/Next.js)", "Media Buying / Meta Ads", "Autre"] as const;

// Champ "honeypot" invisible pour piéger les bots : doit toujours rester vide.
const honeypot = z.string().max(0, "Requête invalide.").optional().or(z.literal(""));

export const contactSchema = z.object({
  name,
  email,
  phone,
  projectType: z.enum(projectTypeOptions, {
    errorMap: () => ({ message: "Veuillez sélectionner un type de projet." }),
  }),
  budget: z.enum(budgetOptions, {
    errorMap: () => ({ message: "Veuillez sélectionner une fourchette de budget." }),
  }),
  message,
  company: honeypot, // honeypot anti-spam
});

export type ContactInput = z.infer<typeof contactSchema>;

export const auditSchema = z.object({
  name,
  email,
  siteUrl: url,
  goal: z
    .string()
    .trim()
    .max(1000, "Merci de rester sous 1000 caractères.")
    .optional()
    .or(z.literal("")),
  company: honeypot, // honeypot anti-spam
});

export type AuditInput = z.infer<typeof auditSchema>;

export const budgetChoices = budgetOptions;
export const projectTypeChoices = projectTypeOptions;

/**
 * Échappe le HTML pour empêcher toute injection dans les emails générés
 * (les champs libres sont insérés dans un template HTML).
 */
export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
