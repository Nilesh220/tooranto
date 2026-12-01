import { NextResponse } from "next/server";

/**
 * Waitlist sign-ups.
 * Validates the number, then forwards it to WAITLIST_WEBHOOK_URL (Google Sheet, Zapier, your API).
 * Without a webhook, sign-ups are written to the server log.
 */

const INDIAN_MOBILE = /^[6-9]\d{9}$/;
const ROLES = new Set(["rider", "captain"]);

// Light, per-instance rate limit: 5 requests per IP per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, { count: number; start: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_HITS;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ message: "Too many tries. Please wait a few minutes." }, { status: 429 });
  }

  let body: { phone?: unknown; role?: unknown; company?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend success so bots learn nothing.
  if (typeof body.company === "string" && body.company.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const phone = typeof body.phone === "string" ? body.phone.replace(/\D/g, "") : "";
  const role = typeof body.role === "string" && ROLES.has(body.role) ? body.role : "rider";
  if (!INDIAN_MOBILE.test(phone)) {
    return NextResponse.json({ message: "Please enter a valid 10-digit mobile number." }, { status: 400 });
  }

  const entry = { phone: `+91${phone}`, role, city: "Patna", source: "tooranto.com", createdAt: new Date().toISOString() };
  const webhook = process.env.WAITLIST_WEBHOOK_URL;

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("[waitlist] webhook failed", err);
      return NextResponse.json({ message: "We couldn't save that just now. Please try again." }, { status: 502 });
    }
  } else {
    console.info("[waitlist] new sign-up (set WAITLIST_WEBHOOK_URL to store these)", entry);
  }

  return NextResponse.json({ ok: true });
}
