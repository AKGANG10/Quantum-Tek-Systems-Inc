import { site } from "@/data/site";
import { sendContactEmail } from "@/lib/email/emailjs";
import { createRateLimiter } from "@/lib/rate-limit";
import { validateContact } from "@/lib/validation/contact";

export const runtime = "nodejs";

const allow = createRateLimiter(5, 10 * 60 * 1000);
const MAX_BODY = 16_000;
const MIN_FILL_MS = 2500;

const reply = (status: number, body: object) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  // Only accept posts from our own pages.
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  let originHost: string | null = null;
  try {
    originHost = origin ? new URL(origin).host : null;
  } catch {
    originHost = null;
  }
  if (!originHost || originHost !== host) return reply(403, { ok: false, message: "This request did not come from our website." });

  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply(415, { ok: false, message: "Unsupported request." });

  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { ok: false, message: "That message is too long." });

  let input: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    input = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, message: "We could not read that message." });
  }

  // Spam checks: a hidden field that people never fill, and a minimum time to complete the form.
  if (input.website || typeof input.elapsed !== "number" || input.elapsed < MIN_FILL_MS) {
    return reply(400, { ok: false, message: `The form was sent too quickly. Wait a few seconds and try again, or email ${site.email}.` });
  }

  const { data, errors, ok } = validateContact(input);
  if (!ok) return reply(422, { ok: false, message: "Some fields need attention.", errors });

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!allow(visitor)) return reply(429, { ok: false, message: `Too many messages in a short time. Wait 10 minutes, or email ${site.email}.` });

  const result = await sendContactEmail(data);
  if (result.status === "sent") return reply(200, { ok: true });

  // Logs never include what the visitor wrote.
  if (result.status === "not_configured") {
    console.error(`[contact] Email is not set up. Missing: ${result.missing.join(", ")}`);
    return reply(503, { ok: false, message: `Online sending is not available yet. Please email ${site.email} or call ${site.phone.display}.` });
  }
  console.error(`[contact] Email failed. ${result.reason}`);
  return reply(502, { ok: false, message: `Our email service did not accept the message. Try again, or email ${site.email}.` });
}
