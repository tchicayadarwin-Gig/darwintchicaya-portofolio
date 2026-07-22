import FunnelGraphic from "@/components/ui/FunnelGraphic";

export default function Hero() {
  return (
    <section id="top" className="section pt-5" aria-label="Présentation">
      <div className="container-xl">
        <div className="row align-items-center gy-5">
          <div className="col-lg-7">
            <span className="eyebrow">Funnel Builder · Systeme.io</span>
            <h1 className="mt-3" style={{ fontSize: "clamp(2.3rem, 5vw, 3.6rem)", lineHeight: 1.08 }}>
              Je construis des tunnels de vente qui transforment vos visiteurs en clients.
            </h1>
            <p className="mt-4" style={{ color: "var(--text-mid)", fontSize: "1.15rem", maxWidth: 560 }}>
              Pages de capture, pages de vente et séquences email pensées avec les frameworks de copywriting de
              Russell Brunson — et renforcées par une expertise en développement React.js / Next.js pour un design
              sur-mesure que la plupart des funnel builders ne peuvent pas offrir.
            </p>

            <div className="d-flex flex-wrap gap-3 mt-4">
              <a href="#projets" className="btn btn-cta">
                Voir mes projets
              </a>
              <a href="#devis" className="btn btn-outline-violet">
                Demander un devis
              </a>
            </div>

            <div className="d-flex flex-wrap gap-4 mt-5">
              <div>
                <p className="mb-0 fw-bold" style={{ color: "var(--text-hi)", fontSize: "1.4rem" }}>Systeme.io</p>
                <p className="small mb-0" style={{ color: "var(--text-low)" }}>Niveau expert</p>
              </div>
              <div>
                <p className="mb-0 fw-bold" style={{ color: "var(--text-hi)", fontSize: "1.4rem" }}>React / Next.js</p>
                <p className="small mb-0" style={{ color: "var(--text-low)" }}>Développement sur-mesure</p>
              </div>
              <div>
                <p className="mb-0 fw-bold" style={{ color: "var(--text-hi)", fontSize: "1.4rem" }}>Dakar, Sénégal</p>
                <p className="small mb-0" style={{ color: "var(--text-low)" }}>Afrique francophone + international</p>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card-surface p-4 d-flex justify-content-center">
              <FunnelGraphic />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
