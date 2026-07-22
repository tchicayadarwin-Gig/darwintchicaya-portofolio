import type { Metadata, Viewport } from "next";
import { Sora, Inter, JetBrains_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.scss";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-mono",
  display: "swap",
});

//const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.darwintchicaya.com";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://cdarwintchicaya-portofolio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Darwin Tchicaya — Funnel Builder Systeme.io & Développeur Frontend",
    template: "%s | Darwin Tchicaya",
  },
  description:
    "Funnel Builder spécialisé Systeme.io : pages de capture, pages de vente et tunnels de vente orientés conversion, renforcés par une expertise en développement React.js / Next.js. Basé à Dakar, disponible pour l'Afrique francophone et l'international.",
  keywords: [
    "funnel builder",
    "tunnel de vente",
    "Systeme.io",
    "copywriting",
    "Russell Brunson",
    "page de vente",
    "page de capture",
    "développeur Next.js",
    "développeur React",
    "Dakar",
    "Sénégal",
  ],
  authors: [{ name: "Darwin Tchicaya" }],
  creator: "Darwin Tchicaya",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: "Darwin Tchicaya — Funnel Builder",
    title: "Darwin Tchicaya — Funnel Builder Systeme.io & Développeur Frontend",
    description:
      "Tunnels de vente Systeme.io orientés conversion, copywriting méthode Russell Brunson et développement React.js / Next.js.",
    images: [{ url: "/images/og-cover.svg", width: 1200, height: 630, alt: "Darwin Tchicaya — Funnel Builder" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Darwin Tchicaya — Funnel Builder Systeme.io & Développeur Frontend",
    description: "Tunnels de vente orientés conversion + développement React.js / Next.js.",
    images: ["/images/og-cover.svg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0a12",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Darwin Tchicaya — Funnel Builder",
  url: siteUrl,
  description:
    "Création de tunnels de vente Systeme.io (pages de capture, pages de vente, séquences email) et développement web React.js / Next.js.",
  areaServed: ["SN", "Afrique francophone", "International"],
  founder: {
    "@type": "Person",
    name: "Darwin Tchicaya",
    jobTitle: "Funnel Builder & Développeur Frontend",
    address: { "@type": "PostalAddress", addressLocality: "Dakar", addressCountry: "SN" },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${sora.variable} ${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main-content" className="visually-hidden-focusable">
          Aller au contenu principal
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
