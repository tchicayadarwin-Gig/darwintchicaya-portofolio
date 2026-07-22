import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projets" className="section" aria-labelledby="projets-title">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Réalisations"
          title="Des tunnels et des projets web pensés pour convertir"
          lead="Chaque page ci-dessous a été conçue avec un objectif précis. Cliquez sur un projet pour consulter la page en ligne."
        />

        <div className="row mt-5 gy-4">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.slug}>
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card card-surface d-block text-decoration-none h-100"
                aria-label={`${project.title} — Cliquer pour consulter la page`}
              >
                <div className="project-card__media">
                  <Image
                    src={project.image}
                    alt={`Aperçu du projet : ${project.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                  <div className="project-card__overlay">
                    <span className="project-card__cta">Cliquer pour consulter →</span>
                  </div>
                </div>

                <div className="p-4">
                  <span className="pill mb-2">{project.category}</span>
                  <p className="fw-bold mt-2 mb-2" style={{ color: "var(--text-hi)" }}>
                    {project.title}
                  </p>
                  <p className="small mb-3" style={{ color: "var(--text-mid)" }}>
                    {project.description}
                  </p>
                  <p className="small mb-0 fw-semibold" style={{ color: "var(--amber-400)" }}>
                    {project.results}
                  </p>
                  <div className="d-flex flex-wrap gap-2 mt-3">
                    {project.tags.map((t) => (
                      <span
                        key={t}
                        className="small px-2 py-1"
                        style={{ background: "var(--bg-900)", borderRadius: 999, color: "var(--text-low)", border: "1px solid var(--surface-border)" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
