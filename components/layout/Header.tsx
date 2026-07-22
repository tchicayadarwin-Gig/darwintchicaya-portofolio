"use client";

import { useState } from "react";
import Link from "next/link";

const NAV_LINKS = [
  { href: "#a-propos", label: "Funnel Building" },
  { href: "#competences", label: "Compétences" },
  { href: "#projets", label: "Projets" },
  { href: "#temoignages", label: "Avis clients" },
  { href: "#cv", label: "CV" },
  { href: "#audit", label: "Audit gratuit" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg container-xl py-3" aria-label="Navigation principale">
        <Link href="#top" className="navbar-brand fw-bold" style={{ color: "var(--text-hi)", fontFamily: "var(--font-display)" }}>
          Darwin<span style={{ color: "var(--violet-400)" }}>.</span>
        </Link>

        <button
          className="btn btn-outline-violet d-lg-none"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Fermer" : "Menu"}
        </button>

        <div id="main-nav" className={`${open ? "d-block" : "d-none"} d-lg-flex w-100 justify-content-between align-items-center mt-3 mt-lg-0`}>
          <ul className="navbar-nav flex-lg-row gap-lg-1 mb-0">
            {NAV_LINKS.map((link) => (
              <li className="nav-item" key={link.href}>
                <a className="nav-link nav-link-custom" href={link.href} onClick={() => setOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#devis" className="btn btn-cta mt-3 mt-lg-0" onClick={() => setOpen(false)}>
            Demander un devis
          </a>
        </div>
      </nav>
    </header>
  );
}
