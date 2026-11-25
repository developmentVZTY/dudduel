import { NextResponse } from "next/server";
import { isEmail } from "@/lib/validation";

export const runtime = "nodejs";

/**
 * Adds an address to the mailing list by forwarding it to
 * NEWSLETTER_WEBHOOK_URL (see .env.example). Until that is set the route
 * answers 503 and the form tells the visitor the list is not open yet.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!isEmail(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 422 });
  }

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ source: "dudduel.co newsletter", subscribedAt: new Date().toISOString(), email }),
    });
    if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Newsletter subscription could not be saved:", error);
    return NextResponse.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
