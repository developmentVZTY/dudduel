import { NextResponse } from "next/server";
import { site } from "@/lib/site";
import { consultationMessage, validateConsultation, type ConsultationRequest } from "@/lib/validation";

export const runtime = "nodejs";

/**
 * Receives an appointment request.
 *
 * Delivery is configured with environment variables (see .env.example):
 *   CONSULTATION_WEBHOOK_URL                  forward the request as JSON
 *   RESEND_API_KEY + CONSULTATION_TO_EMAIL    send it as an email
 *
 * The response says whether the request reached the atelier (`delivered`).
 * When no delivery is configured the form hands the client to WhatsApp
 * instead, so a request is never silently dropped.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const { data, errors, valid } = validateConsultation(body);

  if (!valid) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // Honeypot: real visitors never fill this in.
  if (body && typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true, delivered: true });
  }

  try {
    const delivered = await deliver(data);
    return NextResponse.json({ ok: true, delivered });
  } catch (error) {
    console.error("Consultation request could not be delivered:", error);
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}

async function deliver(data: ConsultationRequest): Promise<boolean> {
  const webhook = process.env.CONSULTATION_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONSULTATION_TO_EMAIL;

  if (webhook) {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "dudduel.co appointment form", receivedAt: new Date().toISOString(), ...data }),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return true;
  }

  if (resendKey && to) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONSULTATION_FROM_EMAIL ?? `${site.name} Website <onboarding@resend.dev>`,
        to: [to],
        reply_to: data.email,
        subject: `Consultation request: ${data.name} (${data.collection})`,
        text: consultationMessage(data),
      }),
    });
    if (!response.ok) throw new Error(`Resend responded ${response.status}`);
    return true;
  }

  return false;
}
