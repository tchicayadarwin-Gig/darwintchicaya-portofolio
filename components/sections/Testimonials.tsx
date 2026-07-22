import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/data/testimonials";

function initials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function TestimonialCard({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="testimonial-card card-surface mb-0">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div className="testimonial-card__stars" aria-hidden="true">
          {"★".repeat(t.rating)}
          {"☆".repeat(5 - t.rating)}
        </div>
        <span style={{ color: "var(--violet-400)", opacity: 0.5, fontSize: "1.6rem" }} aria-hidden="true">
          ”
        </span>
      </div>

      <blockquote className="mb-4" style={{ color: "var(--text-hi)", fontSize: "1.02rem" }}>
        “{t.quote}”
      </blockquote>

      <figcaption className="d-flex align-items-center gap-3">
        <span className="testimonial-card__avatar" aria-hidden="true">
          {initials(t.author)}
        </span>
        <span>
          <span className="d-block fw-semibold" style={{ color: "var(--text-hi)" }}>
            {t.author}
          </span>
          <span className="verified-badge">✓ {t.role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const rowA = testimonials;
  const rowB = [...testimonials].reverse();

  return (
    <section id="temoignages" className="section overflow-hidden" aria-labelledby="temoignages-title" style={{ background: "var(--bg-900)" }}>
      <div className="container-xl">
        <SectionHeading
          align="center"
          eyebrow="Ils m'ont fait confiance"
          title="Ce que mes clients en disent"
          lead="Un aperçu des retours reçus après la mise en ligne de leurs tunnels et projets web."
        />
      </div>

      <div className="mt-5 d-flex flex-column gap-4">
        <div className="testimonial-track">
          <div className="testimonial-marquee" aria-hidden="false">
            {[...rowA, ...rowA].map((t, i) => (
              <TestimonialCard t={t} key={`a-${t.id}-${i}`} />
            ))}
          </div>
        </div>

        <div className="testimonial-track">
          <div className="testimonial-marquee testimonial-marquee--reverse">
            {[...rowB, ...rowB].map((t, i) => (
              <TestimonialCard t={t} key={`b-${t.id}-${i}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
