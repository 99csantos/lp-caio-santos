import { NextResponse } from "next/server";
import { sendLeadToKommo } from "@/lib/kommo";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload inválido." }, { status: 400 });
  }

  // honeypot: bots preenchem campos ocultos, humanos não veem esse campo
  if (typeof body.company_website === "string" && body.company_website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const email = String(body.email ?? "").trim();
  const business = String(body.business ?? "").trim();
  const source = String(body.source ?? "").trim();
  const page = String(body.page ?? "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json({ error: "Informe seu nome." }, { status: 400 });
  }
  if (!phone || phone.replace(/\D/g, "").length < 10) {
    return NextResponse.json({ error: "Informe um WhatsApp válido." }, { status: 400 });
  }

  try {
    await sendLeadToKommo({ name, phone, email, business, source, page });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/lead] falha ao enviar lead ao Kommo:", err);
    return NextResponse.json(
      { error: "Não conseguimos registrar seu contato agora. Tente novamente em instantes." },
      { status: 502 },
    );
  }
}
