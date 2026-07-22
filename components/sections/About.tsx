import SectionHeading from "@/components/ui/SectionHeading";
import { funnelStages, funnelAdvantages } from "@/data/funnel";

const ICONS: Record<string, React.ReactNode> = {
  target: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
    </svg>
  ),
  layers: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M12 3 2 8l10 5 10-5-10-5Z" />
      <path d="M2 14l10 5 10-5" />
    </svg>
  ),
  zap: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
    </svg>
  ),
  chart: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 20V10M12 20V4M20 20v-7" />
    </svg>
  ),
};

export default function About() {
  return (
    <section id="a-propos" className="section" aria-labelledby="a-propos-title">
      <div className="container-xl">
        <SectionHeading
          eyebrow="Qu'est-ce qu'un tunnel de vente ?"
          title="Le funnel building, à quoi ça sert vraiment ?"
          lead="Un funnel (ou tunnel de vente) est un parcours guidé qui accompagne un visiteur, étape par étape, jusqu'à devenir client — au lieu de le laisser se perdre sur un site classique."
        />

        <div className="row mt-5 gy-4 align-items-start">
          <div className="col-lg-5">
            <div className="card-surface p-4">
              {funnelStages.map((s, i) => (
                <div key={s.stage} className={`funnel-stage ${i !== funnelStages.length - 1 ? "pb-4" : ""}`}>
                  <p className="mb-1 fw-bold" style={{ color: "var(--text-hi)" }}>
                    {i + 1}. {s.stage}
                  </p>
                  <p className="mb-0 small" style={{ color: "var(--text-mid)" }}>
                    {s.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-7">
            <div className="row gy-4">
              {funnelAdvantages.map((a) => (
                <div key={a.title} className="col-sm-6">
                  <div className="card-surface p-4 h-100">
                    <div
                      className="mb-3 d-inline-flex align-items-center justify-content-center"
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 12,
                        background: "rgba(139, 92, 246, 0.12)",
                        color: "var(--violet-400)",
                      }}
                    >
                      {ICONS[a.icon]}
                    </div>
                    <p className="fw-bold mb-2" style={{ color: "var(--text-hi)" }}>
                      {a.title}
                    </p>
                    <p className="small mb-0" style={{ color: "var(--text-mid)" }}>
                      {a.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
