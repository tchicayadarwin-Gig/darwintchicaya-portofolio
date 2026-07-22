"use client";

import { useState, FormEvent } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "siteUrl" | "goal", string[]>>;

export default function AuditForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [feedback, setFeedback] = useState<string>("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // capturé avant tout `await` (e.currentTarget devient null après)
    setStatus("loading");
    setErrors({});
    setFeedback("");

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      siteUrl: String(formData.get("siteUrl") ?? ""),
      goal: String(formData.get("goal") ?? ""),
      company: String(formData.get("company") ?? ""), // honeypot
    };

    try {
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? {});
        setFeedback(data.message ?? "Une erreur est survenue.");
        setStatus("error");
        // Diagnostic temporaire : montre précisément quel(s) champ(s) Zod a rejeté,
        // y compris le honeypot "company" qui n'a pas d'affichage dans l'UI.
        console.warn("[AuditForm] Champs rejetés par le serveur:", data.errors);
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      form.reset();
    } catch (err) {
      // Log la vraie erreur cliente (réseau, parsing JSON, etc.) pour diagnostiquer
      // les cas où le serveur a répondu avec succès mais où le navigateur échoue quand même.
      console.error("[AuditForm] Échec de la requête /api/audit:", err);
      setStatus("error");
      setFeedback("Impossible d'envoyer votre demande pour le moment. Réessayez plus tard.");
    }
  }

  return (
    <section id="audit" className="section" aria-labelledby="audit-title" style={{ background: "var(--bg-900)" }}>
      <div className="container-xl">
        <div className="row gy-5 align-items-start">
          <div className="col-lg-5">
            <SectionHeading
              eyebrow="Offert"
              title="Envoyez-moi votre tunnel, je l'audite"
              lead="Partagez le lien de votre site ou de votre tunnel actuel : je regarde sa structure, son copywriting et ses points de friction, puis je vous transmets un retour concret par email."
            />
          </div>

          <div className="col-lg-7">
            <form className="card-surface p-4 p-md-5" onSubmit={handleSubmit} noValidate>
              <input type="text" name="company" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="audit-name" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Nom
                  </label>
                  <input id="audit-name" name="name" required maxLength={80} className="form-control form-control-dark" />
                  {errors.name && <p className="field-error">{errors.name[0]}</p>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="audit-email" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Email
                  </label>
                  <input id="audit-email" name="email" type="email" required maxLength={120} className="form-control form-control-dark" />
                  {errors.email && <p className="field-error">{errors.email[0]}</p>}
                </div>

                <div className="col-12">
                  <label htmlFor="audit-url" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Lien de votre site / tunnel
                  </label>
                  <input
                    id="audit-url"
                    name="siteUrl"
                    type="url"
                    required
                    placeholder="https://..."
                    maxLength={300}
                    className="form-control form-control-dark"
                  />
                  {errors.siteUrl && <p className="field-error">{errors.siteUrl[0]}</p>}
                </div>

                <div className="col-12">
                  <label htmlFor="audit-goal" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Votre objectif (optionnel)
                  </label>
                  <textarea id="audit-goal" name="goal" rows={3} maxLength={1000} className="form-control form-control-dark" />
                  {errors.goal && <p className="field-error">{errors.goal[0]}</p>}
                </div>
              </div>

              <button type="submit" className="btn btn-cta mt-4 w-100 w-md-auto" disabled={status === "loading"}>
                {status === "loading" ? "Envoi en cours..." : "Demander mon audit gratuit"}
              </button>

              {status === "success" && <p className="form-alert-success mt-3 mb-0">{feedback}</p>}
              {status === "error" && <p className="form-alert-error mt-3 mb-0">{feedback}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
