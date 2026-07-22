import nodemailer from "nodemailer";
import { escapeHtml } from "./validation";
import type { ContactInput, AuditInput } from "./validation";

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD) {
    throw new Error(
      "Configuration SMTP manquante. Vérifiez les variables SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD dans votre .env"
    );
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === "true",
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });
}

const toAddress = () => process.env.CONTACT_TO_EMAIL ?? "tchicayadarwin@gmail.com";
const fromAddress = () => process.env.CONTACT_FROM_EMAIL ?? `"Portfolio Darwin" <${process.env.SMTP_USER}>`;

export async function sendContactEmail(data: ContactInput): Promise<void> {
  const transporter = getTransporter();

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1a1a1a;">
      <h2 style="color:#6D28D9;">Nouvelle demande de devis</h2>
      <table cellpadding="6" style="border-collapse: collapse;">
        <tr><td><strong>Nom</strong></td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td><strong>Téléphone</strong></td><td>${escapeHtml(data.phone || "Non renseigné")}</td></tr>
        <tr><td><strong>Type de projet</strong></td><td>${escapeHtml(data.projectType)}</td></tr>
        <tr><td><strong>Budget estimé</strong></td><td>${escapeHtml(data.budget)}</td></tr>
      </table>
      <p><strong>Message :</strong></p>
      <p style="white-space: pre-wrap; background:#f4f2fb; padding:12px; border-radius:8px;">${escapeHtml(data.message)}</p>
    </div>
  `;

  await transporter.sendMail({
    from: fromAddress(),
    to: toAddress(),
    replyTo: data.email,
    subject: `Nouvelle demande de devis — ${data.name}`,
    html,
    text: `Nouvelle demande de devis\n\nNom: ${data.name}\nEmail: ${data.email}\nTéléphone: ${data.phone || "Non renseigné"}\nType de projet: ${data.projectType}\nBudget: ${data.budget}\n\nMessage:\n${data.message}`,
  });
}

export async function sendAuditEmail(data: AuditInput): Promise<void> {
  const transporter = getTransporter();

  const html = `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #1a1a1a;">
      <h2 style="color:#6D28D9;">Nouvelle demande d'audit de tunnel</h2>
      <table cellpadding="6" style="border-collapse: collapse;">
        <tr><td><strong>Nom</strong></td><td>${escapeHtml(data.name)}</td></tr>
        <tr><td><strong>Email</strong></td><td>${escapeHtml(data.email)}</td></tr>
        <tr><td><strong>Site / Tunnel à auditer</strong></td><td><a href="${escapeHtml(data.siteUrl)}">${escapeHtml(data.siteUrl)}</a></td></tr>
      </table>
      <p><strong>Objectif / contexte :</strong></p>
      <p style="white-space: pre-wrap; background:#f4f2fb; padding:12px; border-radius:8px;">${escapeHtml(data.goal || "Non précisé")}</p>
    </div>
  `;

  await transporter.sendMail({
    from: fromAddress(),
    to: toAddress(),
    replyTo: data.email,
    subject: `Nouvelle demande d'audit — ${data.name}`,
    html,
    text: `Nouvelle demande d'audit\n\nNom: ${data.name}\nEmail: ${data.email}\nSite: ${data.siteUrl}\nObjectif: ${data.goal || "Non précisé"}`,
  });
}
