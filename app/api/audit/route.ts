import { NextRequest, NextResponse } from "next/server";
import { auditSchema } from "@/lib/validation";
import { sendAuditEmail } from "@/lib/mailer";
import { isRateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(`audit:${ip}`)) {
      return NextResponse.json(
        { success: false, message: "Trop de tentatives. Merci de réessayer dans quelques minutes." },
        { status: 429 }
      );
    }

    const contentType = req.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return NextResponse.json({ success: false, message: "Format de requête invalide." }, { status: 415 });
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, message: "Corps de requête invalide." }, { status: 400 });
    }

    const parsed = auditSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      return NextResponse.json(
        { success: false, message: "Certains champs sont invalides.", errors: fieldErrors },
        { status: 422 }
      );
    }

    if (parsed.data.company) {
      return NextResponse.json({ success: true, message: "Demande envoyée." }, { status: 200 });
    }

    await sendAuditEmail(parsed.data);

    return NextResponse.json(
      { success: true, message: "Votre lien a bien été transmis. Vous recevrez un retour par email." },
      { status: 200 }
    );
  } catch (error) {
    console.error("[api/audit] Erreur:", error);
    return NextResponse.json(
      { success: false, message: "Une erreur est survenue lors de l'envoi. Merci de réessayer un peu plus tard." },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ success: false, message: "Méthode non autorisée." }, { status: 405 });
}
