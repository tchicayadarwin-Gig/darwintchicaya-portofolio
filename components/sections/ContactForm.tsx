"use client";

import { useState, FormEvent } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { budgetChoices, projectTypeChoices } from "@/lib/validation";

type Status = "idle" | "loading" | "success" | "error";
type Errors = Partial<Record<"name" | "email" | "phone" | "projectType" | "budget" | "message", string[]>>;

export default function ContactForm() {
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
      phone: String(formData.get("phone") ?? ""),
      projectType: String(formData.get("projectType") ?? ""),
      budget: String(formData.get("budget") ?? ""),
      message: String(formData.get("message") ?? ""),
      company: String(formData.get("company") ?? ""), // honeypot
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? {});
        setFeedback(data.message ?? "Une erreur est survenue.");
        setStatus("error");
        console.warn("[ContactForm] Champs rejetés par le serveur:", data.errors);
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      form.reset();
    } catch (err) {
      // Log la vraie erreur cliente (réseau, parsing JSON, etc.) pour diagnostiquer
      // les cas où le serveur a répondu avec succès mais où le navigateur échoue quand même.
      console.error("[ContactForm] Échec de la requête /api/contact:", err);
      setStatus("error");
      setFeedback("Impossible d'envoyer votre message pour le moment. Réessayez plus tard.");
    }
  }

  return (
    <section id="devis" className="section" aria-labelledby="devis-title">
      <div className="container-xl">
        <div className="row gy-5 align-items-start">
          <div className="col-lg-5">
            <SectionHeading
              eyebrow="Travaillons ensemble"
              title="Demander un devis"
              lead="Décrivez votre projet en quelques lignes. Je réponds généralement sous 24 à 48h avec des questions précises ou une première proposition."
            />
            <ul className="list-unstyled d-flex flex-column gap-3 mt-4">
              <li className="d-flex gap-2">
                <span style={{ color: "var(--violet-400)" }}>✓</span>
                <span style={{ color: "var(--text-mid)" }}>Réponse sous 24-48h</span>
              </li>
              <li className="d-flex gap-2">
                <span style={{ color: "var(--violet-400)" }}>✓</span>
                <span style={{ color: "var(--text-mid)" }}>Échange gratuit avant devis</span>
              </li>
              <li className="d-flex gap-2">
                <span style={{ color: "var(--violet-400)" }}>✓</span>
                <span style={{ color: "var(--text-mid)" }}>Confidentialité de votre projet garantie</span>
              </li>
            </ul>
          </div>

          <div className="col-lg-7">
            <form className="card-surface p-4 p-md-5" onSubmit={handleSubmit} noValidate>
              <input type="text" name="company" className="hp-field" tabIndex={-1} autoComplete="off" aria-hidden="true" />

              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="contact-name" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Nom
                  </label>
                  <input id="contact-name" name="name" required maxLength={80} className="form-control form-control-dark" />
                  {errors.name && <p className="field-error">{errors.name[0]}</p>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="contact-email" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Email
                  </label>
                  <input id="contact-email" name="email" type="email" required maxLength={120} className="form-control form-control-dark" />
                  {errors.email && <p className="field-error">{errors.email[0]}</p>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="contact-phone" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Téléphone (optionnel)
                  </label>
                  <input id="contact-phone" name="phone" maxLength={30} className="form-control form-control-dark" />
                  {errors.phone && <p className="field-error">{errors.phone[0]}</p>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="contact-type" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Type de projet
                  </label>
                  <select id="contact-type" name="projectType" required defaultValue="" className="form-select form-select-dark">
                    <option value="" disabled>
                      Choisir...
                    </option>
                    {projectTypeChoices.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && <p className="field-error">{errors.projectType[0]}</p>}
                </div>

                <div className="col-12">
                  <label htmlFor="contact-budget" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Budget estimé
                  </label>
                  <select id="contact-budget" name="budget" required defaultValue="" className="form-select form-select-dark">
                    <option value="" disabled>
                      Choisir...
                    </option>
                    {budgetChoices.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {errors.budget && <p className="field-error">{errors.budget[0]}</p>}
                </div>

                <div className="col-12">
                  <label htmlFor="contact-message" className="form-label small" style={{ color: "var(--text-mid)" }}>
                    Décrivez votre projet
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={20}
                    maxLength={3000}
                    rows={5}
                    className="form-control form-control-dark"
                  />
                  {errors.message && <p className="field-error">{errors.message[0]}</p>}
                </div>
              </div>

              <button type="submit" className="btn btn-cta mt-4 w-100 w-md-auto" disabled={status === "loading"}>
                {status === "loading" ? "Envoi en cours..." : "Envoyer ma demande"}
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
