# Portfolio — Darwin Tchicaya (Funnel Builder)

Portfolio professionnel construit avec **Next.js 16 (App Router)**, **TypeScript** et **Bootstrap 5**.

## 🚀 Installation

```bash
npm install
```

Copiez `.env.example` en `.env.local` et renseignez vos identifiants SMTP :

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Le site est accessible sur `http://localhost:3000`.

## 📁 Structure du projet

```
app/
  layout.tsx          → layout racine, polices, SEO (metadata + JSON-LD)
  page.tsx             → assemble toutes les sections de la page d'accueil
  sitemap.ts / robots.ts
  api/contact/route.ts → traitement du formulaire "Devis" (Nodemailer)
  api/audit/route.ts   → traitement du formulaire "Audit gratuit" (Nodemailer)
components/
  layout/               → Header (nav responsive), Footer
  sections/              → Hero, About (explication funnel building), Skills,
                           Projects, Testimonials (galerie animée), Resume (CV),
                           AuditForm, ContactForm
  ui/                    → SectionHeading, FunnelGraphic (illustration SVG)
data/                    → contenu éditable (projets, témoignages, compétences, funnel)
lib/                     → validation.ts (Zod), mailer.ts (Nodemailer), rateLimit.ts
public/
  cv/                    → CV PDF téléchargeable
  images/projects/       → visuels des projets (SVG placeholders à remplacer)
```

## ✏️ Personnalisation rapide

1. **Images de projets** : remplacez les fichiers dans `public/images/projects/`
   par de vraies captures d'écran (mêmes noms de fichiers, ou mettez à jour
   `data/projects.ts`).
2. **Liens des projets** : dans `data/projects.ts`, remplacez `href: "#"` par
   l'URL réelle de chaque page/tunnel.
3. **Témoignages** : le contenu de `data/testimonials.ts` est un exemple —
   remplacez-le par de vrais retours clients (avec leur accord).
4. **CV** : remplacez `public/cv/Darwin-Tchicaya-CV-FunnelBuilder.pdf` par la
   dernière version si besoin.

## 📧 Configuration de l'envoi d'emails (Nodemailer)

Les deux formulaires (`/api/contact` et `/api/audit`) utilisent Nodemailer.
Renseignez dans `.env.local` :

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASSWORD`
- `CONTACT_TO_EMAIL` : adresse qui reçoit les demandes
- `CONTACT_FROM_EMAIL` : adresse d'expédition affichée

Compatible avec Gmail (mot de passe d'application), SendGrid, Mailgun,
OVH, Zoho, etc. — tout fournisseur SMTP standard.

## 🔒 Sécurité mise en place

- Validation stricte **côté serveur** de tous les champs (schémas Zod dans
  `lib/validation.ts`) : longueur, format, regex, types énumérés.
- Échappement HTML (`escapeHtml`) avant insertion dans les emails générés,
  pour éviter toute injection.
- **Champ honeypot** invisible (`company`) sur chaque formulaire pour piéger
  les bots.
- **Rate limiting** en mémoire (5 requêtes / 10 min / IP / formulaire) dans
  `lib/rateLimit.ts`.
- Vérification du `Content-Type` et gestion propre des erreurs de parsing JSON.
- En-têtes de sécurité HTTP définis dans `next.config.ts`
  (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, etc.).
- Messages d'erreur affichés côté client, champ par champ, à partir de la
  réponse du serveur (aucune confiance accordée à la seule validation front).

## 🔎 SEO

- Balises sémantiques (`header`, `nav`, `main`, `section`, `footer`).
- `metadata` Next.js complet (title template, description, Open Graph,
  Twitter Card, canonical).
- Données structurées JSON-LD (`ProfessionalService`) dans `app/layout.tsx`.
- `sitemap.ts` et `robots.ts` générés dynamiquement.
- Images optimisées via `next/image` avec attributs `alt` descriptifs.
- Police chargée via `next/font` (auto-hébergée, pas de requête externe
  bloquante).

## 🏗️ Build de production

```bash
npm run build
npm run start
```

## 🧩 Stack technique

Next.js 16 · TypeScript · Bootstrap 5 · Sass · Zod · Nodemailer
