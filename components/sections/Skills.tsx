import SectionHeading from "@/components/ui/SectionHeading";
import { skillGroups, languages } from "@/data/skills";

export default function Skills() {
  return (
    <section id="competences" className="section" aria-labelledby="competences-title" style={{ background: "var(--bg-900)" }}>
      <div className="container-xl">
        <SectionHeading
          eyebrow="Boîte à outils"
          title="Compétences"
          lead="Un profil hybride : la stratégie de conversion d'un funnel builder, associée aux compétences techniques d'un développeur front-end."
        />

        <div className="row mt-5 gy-4">
          {skillGroups.map((group) => (
            <div className="col-md-4" key={group.title}>
              <div className="card-surface p-4 h-100">
                <p className="fw-bold mb-3" style={{ color: "var(--text-hi)" }}>
                  {group.title}
                </p>
                <ul className="list-unstyled d-flex flex-column gap-2 mb-0">
                  {group.items.map((item) => (
                    <li key={item} className="d-flex align-items-center gap-2">
                      <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--violet-400)", flex: "0 0 auto" }} />
                      <span style={{ color: "var(--text-mid)" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="d-flex gap-4 mt-4">
          {languages.map((l) => (
            <span className="pill" key={l.label}>
              {l.label} · {l.level}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
