export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ borderTop: "1px solid var(--surface-border)", background: "var(--bg-900)" }} className="pt-5 pb-4 mt-5">
      <div className="container-xl">
        <div className="row gy-4">
          <div className="col-12 col-md-4">
            <p className="fw-bold mb-2" style={{ color: "var(--text-hi)", fontFamily: "var(--font-display)" }}>
              Darwin Tchicaya
            </p>
            <p className="mb-0" style={{ color: "var(--text-low)" }}>
              Funnel Builder Systeme.io &amp; Développeur Frontend basé à Dakar, Sénégal — au service de l&apos;Afrique
              francophone et des clients internationaux.
            </p>
          </div>

          <div className="col-6 col-md-2">
            <p className="fw-semibold mb-3" style={{ color: "var(--text-hi)" }}>
              Naviguer
            </p>
            <ul className="list-unstyled footer-links d-flex flex-column gap-2">
              <li><a href="#a-propos">Funnel Building</a></li>
              <li><a href="#projets">Projets</a></li>
              <li><a href="#temoignages">Avis clients</a></li>
              <li><a href="#cv">CV</a></li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <p className="fw-semibold mb-3" style={{ color: "var(--text-hi)" }}>
              Services
            </p>
            <ul className="list-unstyled footer-links d-flex flex-column gap-2">
              <li><a href="#audit">Audit gratuit de tunnel</a></li>
              <li><a href="#devis">Demander un devis</a></li>
            </ul>
          </div>

          <div className="col-12 col-md-3">
            <p className="fw-semibold mb-3" style={{ color: "var(--text-hi)" }}>
              Contact
            </p>
            <ul className="list-unstyled footer-links d-flex flex-column gap-2">
              <li><a href="mailto:tchicayadarwin@gmail.com">tchicayadarwin@gmail.com</a></li>
              <li><a href="tel:+221770946053">+221 77 094 60 53</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            </ul>
          </div>
        </div>

        <hr className="divider-fade my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="mb-0 small" style={{ color: "var(--text-low)" }}>
            © {year} Darwin Tchicaya. Tous droits réservés.
          </p>
          <p className="mb-0 small" style={{ color: "var(--text-low)" }}>
            Conçu &amp; développé avec Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
