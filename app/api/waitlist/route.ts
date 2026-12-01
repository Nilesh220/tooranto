import { NextResponse } from "next/server";

/**
 * Waitlist sign-ups.
 * Validates the Indian mobile number and stores it in the Tooranto Supabase project.
 * Inserts into `waitlist` when available, or falls back to `riders` / `captains`.
 * Optionally forwards to WAITLIST_WEBHOOK_URL if configured.
 */

const DEFAULT_SUPABASE_URL = "https://cpqwygnbiqrchwehctoq.supabase.co";
// Public publishable key (RLS-protected, matching the Tooranto Flutter app); override via env vars in Vercel.
const DEFAULT_SUPABASE_KEY = "sb_publishable_Ftgol_yTWNHXvopUc0ePdA_sLpMVRcj";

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

function supabaseConfig() {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_SUPABASE_URL).replace(/\/+$/, "");
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    DEFAULT_SUPABASE_KEY;
  return { url, key };
}

async function saveToSupabase(entry: { phone: string; role: string; city: string; source: string; createdAt: string }) {
  const { url, key } = supabaseConfig();
  const headers: Record<string, string> = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    Prefer: "return=minimal",
  };

  // Try dedicated `waitlist` table first (if created via supabase_waitlist.sql).
  const waitlistRes = await fetch(`${url}/rest/v1/waitlist`, {
    method: "POST",
    headers,
    body: JSON.stringify({
      phone: entry.phone,
      role: entry.role,
      city: entry.city,
      source: entry.source,
      created_at: entry.createdAt,
    }),
    signal: AbortSignal.timeout(8000),
  });

  if (waitlistRes.ok) return;

  const waitlistErrText = await waitlistRes.text().catch(() => "");
  // Duplicate phone already on waitlist -> treat as success.
  if (waitlistRes.status === 409 || waitlistErrText.includes("23505")) return;

  // If `waitlist` table does not exist yet (PGRST205 / 404), fall back to `riders` or `captains`.
  const missingWaitlistTable = waitlistRes.status === 404 || waitlistErrText.includes("PGRST205");
  if (!missingWaitlistTable) {
    throw new Error(`Supabase waitlist responded ${waitlistRes.status}: ${waitlistErrText}`);
  }

  const isCaptain = entry.role === "captain";
  const table = isCaptain ? "captains" : "riders";
  const payload = isCaptain
    ? {
        phone: entry.phone,
        name: "Waitlist Captain",
        plate: "Waitlist",
        online: false,
        lat: 25.5941,
        lng: 85.1376,
      }
    : {
        phone: entry.phone,
        name: "Waitlist Rider",
      };

  const fallbackRes = await fetch(`${url}/rest/v1/${table}?on_conflict=phone`, {
    method: "POST",
    headers: {
      ...headers,
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });

  if (!fallbackRes.ok) {
    const errText = await fallbackRes.text().catch(() => "");
    throw new Error(`Supabase ${table} responded ${fallbackRes.status}: ${errText}`);
  }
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

  try {
    await saveToSupabase(entry);
  } catch (err) {
    console.error("[waitlist] supabase failed", err);
    return NextResponse.json({ message: "We couldn't save that just now. Please try again." }, { status: 502 });
  }

  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) console.error(`[waitlist] webhook responded ${res.status}`);
    } catch (err) {
      console.error("[waitlist] webhook failed", err);
    }
  }

  return NextResponse.json({ ok: true });
}
