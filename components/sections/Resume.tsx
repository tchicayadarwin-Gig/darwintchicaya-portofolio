import SectionHeading from "@/components/ui/SectionHeading";

const CV_PATH = "/cv/Darwin-Tchicaya-CV-FunnelBuilder.pdf";

export default function Resume() {
  return (
    <section id="cv" className="section" aria-labelledby="cv-title">
      <div className="container-xl">
        <div className="row align-items-center gy-4">
          <div className="col-lg-7">
            <SectionHeading
              eyebrow="Parcours"
              title="Consultez mon CV complet"
              lead="Formation, expériences professionnelles et projets détaillés — pour les recruteurs comme pour les clients qui veulent en savoir plus avant de me contacter."
            />
            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href={CV_PATH} download className="btn btn-cta">
                Télécharger le CV (PDF)
              </a>
              <a href={CV_PATH} target="_blank" rel="noopener noreferrer" className="btn btn-outline-violet">
                Consulter en ligne
              </a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card-surface p-4">
              <p className="fw-bold mb-3" style={{ color: "var(--text-hi)" }}>
                En bref
              </p>
              <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
                <li>
                  <span className="d-block small" style={{ color: "var(--text-low)" }}>Formation</span>
                  <span style={{ color: "var(--text-mid)" }}>Licence Génie Logiciel — ICAGI, Dakar</span>
                </li>
                <li>
                  <span className="d-block small" style={{ color: "var(--text-low)" }}>Expérience</span>
                  <span style={{ color: "var(--text-mid)" }}>Développeur Frontend — Loyal Service &amp; IPCOM</span>
                </li>
                <li>
                  <span className="d-block small" style={{ color: "var(--text-low)" }}>Spécialité</span>
                  <span style={{ color: "var(--text-mid)" }}>Funnel Building Systeme.io + développement React/Next.js</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
